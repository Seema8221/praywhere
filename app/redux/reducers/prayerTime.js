import {PRAYER_TIME_REQUEST, PRAYER_TIME_LOADING, PRAYER_TIME_LOADED } from '../actions/prayerTime';


export const prayerTimeReducer = (state=[], action) =>{
    switch(action.type){
        case PRAYER_TIME_REQUEST:
            return{
            ...state,
            payload:action.payload,
            isloadingComplete:true

        }
        case PRAYER_TIME_LOADING:
            return{
                ...state,
                payload:{},
                isloadingComplete: action.isloadingComplete
        }
        case PRAYER_TIME_LOADED:
            return{
                ...state,
                isloadingComplete: action.isloadingComplete
            }
   
        default:
        return state
        
    }

}