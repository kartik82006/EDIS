import mongoose, {isValidObjectId} from "mongoose"
import {Video} from "../models/video.model.js"
import {User} from "../models/user.model.js"
import {Like} from "../models/like.model.js"
import {Comment} from "../models/comment.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"


const getAllVideos = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, query, sortBy, sortType, userId } = req.query
    
    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Get all published videos with pagination
    const videos = await Video.find({ isPublished: true })
        .skip(skip)
        .limit(parseInt(limit))
        .populate('owner', 'username avatar fullName');

    // Get total count
    const totalVideos = await Video.countDocuments({ isPublished: true });

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                videos,
                currentPage: parseInt(page),
                totalPages: Math.ceil(totalVideos / parseInt(limit)),
                totalVideos
            },
            "Videos fetched successfully"
        )
    );
})



const publishAVideo = asyncHandler(async (req, res) => {
    const { title, description} = req.body
    // TODO: get video, upload to cloudinary, create video
    const user = req.user._id;
    if(!req.file){
        throw new ApiError(400, "Video file is required");

    }
    const videoUploadResult = await uploadOnCloudinary(req.file.path,"videos");

    const newVideo = await Video.create({
        title,
        description,
        videoUrl: videoUploadResult.secure_url,
        duration: videoUploadResult.duration,
        owner:user,
        isPublished:true,
        views:0
    });

    return res.status(201).json(
        new ApiResponse(201, newVideo, "Video published successfully")
    );
})

const getVideoById = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: get video by id
    if(!isValidObjectId(videoId)){
        throw new ApiError(400, "Invalid video id");
    }
    const video = await Video.findById((videoId)).populate("owner", "username fullName avatar");
    
    if(!video){
        throw new ApiError(404, "Video not found");
    }
    return res.status(200).json(
        new ApiResponse(200, video, "Video fetched successfully")
    );
})

const updateVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    const { title, description } = req.body;
    
    if(!isValidObjectId(videoId)){
        throw new ApiError(400, "Invalid video id");
    }

    if(!title && !description){
        throw new ApiError(400, "Title or description is required");
    }

    const updateData = {};
    if(title) updateData.title = title;
    if(description) updateData.description = description;

    const video = await Video.findByIdAndUpdate(
        videoId,
        updateData,
        {new: true}
    ).populate("owner", "username fullName avatar");

    if(!video){
        throw new ApiError(404, "Video not found");
    }
    
    return res.status(200).json(
        new ApiResponse(200, video, "Video data updated successfully")
    );
})

const deleteVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params

    if(!isValidObjectId(videoId)){
        throw new ApiError(400, "Invalid video id");
    }

    const video = await Video.findById(videoId);
    
    if(!video){
        throw new ApiError(404, "Video not found");
    }

    // Delete all likes related to this video
    await Like.deleteMany({ video: videoId });

    // Delete all comments related to this video
    await Comment.deleteMany({ video: videoId });

    // Delete the video
    await Video.findByIdAndDelete(videoId);

    return res.status(200).json(
        new ApiResponse(200, { videoId }, "Video and related data deleted successfully")
    );
})

const togglePublishStatus = asyncHandler(async (req, res) => {
    const { videoId } = req.params

    await Video.findByIdAndUpdate(videoId,
        [{$set: {isPublished: {$not :"$isPublished"}}}],
        
    )
})

export {
    getAllVideos,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
}
