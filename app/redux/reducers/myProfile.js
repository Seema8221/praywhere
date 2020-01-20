import {GETUSER_DATA_REQUEST, GETUSER_DATA_LOADING, GETUSER_DATA_LOADED } from '../actions/myProfile';

export const myProfielReducer = (state=[], action) =>{
    switch(action.type){
        case GETUSER_DATA_REQUEST:
            return{
            ...state,
            payload:action.payload,
            isloadingComplete:true

        }
        case GETUSER_DATA_LOADING:
            return{
                ...state,
                payload:{},
                isloadingComplete: action.isloadingComplete
        }
        case GETUSER_DATA_LOADED:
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