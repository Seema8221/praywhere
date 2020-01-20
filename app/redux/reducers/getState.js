import {GET_STATE_LIST_REQUEST, GET_STATE_LIST_LOADING, GET_STATE_LIST_LOADED} from '../actions/getState';


export const getStateReducer = (state=[], action) =>{
    switch(action.type){
        case GET_STATE_LIST_REQUEST:
            return{
            ...state,
            payloadStateList:action.payloadStateList,
            isloadingState:true

        }
        case GET_STATE_LIST_LOADING:
            return{
                ...state,
                payloadStateList:{},
                isloadingState: action.isloadingState
        }
        case GET_STATE_LIST_LOADED:
            return{
                ...state,
                isloadingState: action.isloadingState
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