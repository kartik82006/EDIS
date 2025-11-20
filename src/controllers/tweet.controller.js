import mongoose, { isValidObjectId } from "mongoose"
import {Tweet} from "../models/tweet.model.js"
import {User} from "../models/user.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"


const createTweet = asyncHandler(async (req, res) => {
    const { content } = req.body;
    // Owner comes from JWT token - already validated by verifyJWT middleware
    const owner = req.user._id;

    if(!content || content.trim().length === 0){
        throw new ApiError(400,"Content is required");
    }

    const tweet = await Tweet.create({
        owner,
        content
    });

    if(!tweet){
        throw new ApiError(500,"Failed to create tweet");
    }

    return res
        .status(201)
        .json(new ApiResponse(201, tweet, "Tweet created successfully"));
})

const getUserTweets = asyncHandler(async (req, res) => {
    // Get userId from route params to view ANY user's tweets
    const { userId } = req.params;

    if(!isValidObjectId(userId)){
        throw new ApiError(400,"Invalid user id");
    }

    const tweets = await Tweet.find({owner: userId})
        .populate("owner", "username fullName avatar")
        .sort({createdAt: -1});
    const tweetsCount = await Tweet.countDocuments({owner: userId});
    return res
        .status(200)
        .json(new ApiResponse(200, {tweets, tweetsCount}, "User tweets fetched successfully"));
})

const updateTweet = asyncHandler(async (req, res) => {
    const { tweetId } = req.params; 
    const { content } = req.body;
    
    if(!isValidObjectId(tweetId)){
        throw new ApiError(400,"Invalid tweet id");
    }
    
    if(!content || content.trim().length === 0){
        throw new ApiError(400,"Content is required");
    }

    // Use findOneAndUpdate - single DB operation, more efficient!
    const tweet = await Tweet.findOneAndUpdate(
        { _id: tweetId, owner: req.user._id }, // req.user._id from JWT middleware
        { content },
        { new: true }
    ).populate("owner", "username fullName avatar");

    if(!tweet){
        throw new ApiError(404,"Tweet not found or you are not authorized");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, tweet, "Tweet updated successfully"));
})

const deleteTweet = asyncHandler(async (req, res) => {
    //TODO: delete tweet
})

export {
    createTweet,
    getUserTweets,
    updateTweet,
    deleteTweet
}
