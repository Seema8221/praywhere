import {HOMESCREEN_QUESTION_REQUEST, HOMESCREEN_QUESTION_LOADING, HOMESCREEN_QUESTION_LOADED, HOMESCREEN_FAILED_LOAD } from '../actions/homeScreen';

export const homeReducer = (state=[], action) =>{
    switch(action.type){
        case HOMESCREEN_QUESTION_REQUEST:
            return{
            ...state,
            payload:action.payload,
            isloadingComplete:true

        }
        case HOMESCREEN_QUESTION_LOADING:
            return{
                ...state,
                payload:{},
                isloadingComplete: action.isloadingComplete
        }
        case HOMESCREEN_QUESTION_LOADED:
            return{
                ...state,
                isloadingComplete: action.isloadingComplete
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