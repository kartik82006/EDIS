import mongoose, {isValidObjectId} from "mongoose"
import {Playlist} from "../models/playlist.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import { pipeline } from "stream"


const createPlaylist = asyncHandler(async (req, res) => {
    const {name, description} = req.body

    if(!(name || description)){
        throw new ApiError(400, "Name or Description is required to create playlist");
    }
    //TODO: create playlist
    
    const newPlaylist = await Playlist.create({
        name,
        description,
        owner: req.user._id,
        videos: []
    })

})

const getUserPlaylists = asyncHandler(async (req, res) => {
    const {userId} = req.params
    //TODO: get user playlists
    if(!isValidObjectId(userId)){
        throw new ApiError(400,"Invalid user id");
    }

    // const playlists = await Playlist.find({owner:userId})
    // return res
    //     .status(200)
    //     .json(new ApiResponse(200, {playlists}, "User playlists found successfully"));

    const playlists = await Playlist.find({owner:userId})
    const playlistsCount = await Playlist.countDocuments({owner:userId})

    return res
        .status(200)
        .json(new ApiResponse(200, {playlists, playlistsCount}, "User playlists fetched successfully"));
})

const getPlaylistById = asyncHandler(async (req, res) => {
    const {playlistId} = req.params
    //TODO: get playlist by id
    if(!isValidObjectId(playlistId)){
        throw new ApiError(400,"Invalid playlist id");
    }

    const playlist = await Playlist.findById(playlistId).populate("videos")

    if(!playlist){
        throw new ApiError(404,"Playlist not found");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, playlist, "Playlist fetched successfully"));
})

const addVideoToPlaylist = asyncHandler(async (req, res) => {
    const {playlistId, videoId} = req.params

    if(!isValidObjectId(playlistId)){
        throw new ApiError(400, "Invalid playlist id");
    }

    if(!isValidObjectId(videoId)){
        throw new ApiError(400, "Invalid video id");
    }

    const updatedPlaylist =  await Playlist.findByIdAndUpdate(
        playlistId,
        {$addToSet :{videos: videoId}},
        {new:true}
    ).populate("videos");

    if(!updatePlaylist){
        throw new ApiError(401, "Playlist not found")
    }
    
    return res
    .status(200)
    .json(new ApiResponse(200, updatedPlaylist, "successfully added video to playlist"))

})

const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
    const {playlistId, videoId} = req.params
    // TODO: remove video from playlist
    if(!isValidObjectId(playlistId)){
        throw new ApiError(400, "Invalid playlist id");
    }

    if(!isValidObjectId(videoId)){
        throw new ApiError(400, "Invalid video id");
    }

    const updatedPlaylist = await Playlist.findByIdAndUpdate(
        playlistId,
        { $pull: { videos: videoId } },
        { new: true }
    ).populate("videos");

    if(!updatedPlaylist){
        throw new ApiError(404, "Playlist not found");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, updatedPlaylist, "Video removed from playlist successfully"));

})

const deletePlaylist = asyncHandler(async (req, res) => {
    const {playlistId} = req.params
    // TODO: delete playlist
    if(!isValidObjectId(playlistId)){
        throw new ApiError(400, "Invalid playlist id");
    }
    const deletedPlaylist = await Playlist.findByIdAndDelete(playlistId)
    const message = deletedPlaylist ? "Playlist deleted successfully" : "Playlist not found";
    
    return res
        .status(deletedPlaylist ? 200 : 404)
        .json(new ApiResponse(deletedPlaylist ? 200 : 404, deletedPlaylist, message));
})

const updatePlaylist = asyncHandler(async (req, res) => {
    const {playlistId} = req.params
    const {name, description} = req.body
    //TODO: update playlist
    if(!isValidObjectId(playlistId)){
        throw new ApiError(400, "Invalid playlist id");
    }

    if(!(name || description)){
        throw new ApiError(400, "Name or Description is required to update playlist");
    }
    
    const updatedPlaylist = await Playlist.findByIdAndUpdate(
        playlistId,
        {name, description},
        {new: true}
    )
})

export {
    createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist
}
