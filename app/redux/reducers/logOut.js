import {LOGOUT_REQUEST, LOGOUT_LOADING, LOGOUT_LOADED } from '../actions/logOut';

export const logOutReducer = (state=[], action) =>{
    switch(action.type){
        case LOGOUT_REQUEST:
            return{
            ...state,
            payload:action.payload,
            isloadingComplete:true

        }
        case LOGOUT_LOADING:
            return{
                ...state,
                payload:{},
                isloadingComplete: action.isloadingComplete
        }
        case LOGOUT_LOADED:
            return{
                ...state,
                isloadingComplete: action.isloadingComplete
            }

        default:
        return state
        
    }

}