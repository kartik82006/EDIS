import mongoose, {isValidObjectId} from "mongoose"
import {User} from "../models/user.model.js"
import { Subscription } from "../models/subscription.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"


const toggleSubscription = asyncHandler(async (req, res) => {
    const {channelId} = req.params
    // TODO: toggle subscription
    if(!isValidObjectId(channelId)){
        throw new ApiError(400, "Invalid channel id");
    }

    const deletedSubscription = await Subscription.findOneAndDelete({
        subscriber: req.user._id,
        channel: channelId
    });
    
    if(deletedSubscription){
        return res
            .status(200)
            .json(new ApiResponse(200,null, "Unsubscribed successfully"));
    }
    else{
        const newSubscription = await Subscription.create({
            subscriber:req.user._id,
            channel: channelId
        })
        return res
            .status(201)
            .json(new ApiResponse(201, newSubscription, "Subscribed successfully"));
    }
  
    
})

// controller to return subscriber list of a channel
const getUserChannelSubscribers = asyncHandler(async (req, res) => {
    const {channelId} = req.params

    if(!isValidObjectId(channelId)){
        throw new ApiError(400, "Invalid channel id");
    }

    const subscriptions = await Subscription.countDocuments({channel: channelId})

    return res
        .status(200)
        .json(new ApiResponse(200, {subscriptions}, "Channel subscribers count fetched successfully"));
})

// controller to return channel list to which user has subscribed
const getSubscribedChannels = asyncHandler(async (req, res) => {
    const { subscriberId } = req.params

    if(!isValidObjectId(subscriberId)){
        throw new ApiError(400,"Invalid Subscriber id");
    }

    const subscribedTo = await Subscription.find({subscriber:subscriberId})

    res
        .status(200)
        .json(new ApiResponse(200, {subscribedTo}, "Subscribed channels count fetched successfully"));
})

export {
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
}