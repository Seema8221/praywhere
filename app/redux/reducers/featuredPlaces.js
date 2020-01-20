import {HOMESCREEN_FEATURED_PLACES_REQUEST, HOMESCREEN_FEATURED_PLACES_LOADING, HOMESCREEN_FEATURED_PLACES_LOADED, HOMESCREEN_FAILED_LOAD } from '../actions/featuredPlaces';

export const featuredReducer = (state=[], action) =>{
    switch(action.type){
        case HOMESCREEN_FEATURED_PLACES_REQUEST:
            return{
            ...state,
            payloadFeatured:action.payloadFeatured,
            isloading:true

        }
        case HOMESCREEN_FEATURED_PLACES_LOADING:
            return{
                ...state,
                payloadFeatured:{},
                isloading: action.isloading
        }
        case HOMESCREEN_FEATURED_PLACES_LOADED:
            return{
                ...state,
                isloading: action.isloading
            }
        // case HOMESCREEN_FAILED_LOAD:
        //     return {
        //        ...state,
        //        payload:[]
        //     }
        default:
        return state
        
    }

}