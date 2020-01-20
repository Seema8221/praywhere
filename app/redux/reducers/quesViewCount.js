import {QUES_VIEW_REQUEST, QUES_VIEW_LOADING, QUES_VIEW_LOADED} from '../actions/quesViewCount';


export const getViewCountReducer = (state=[], action) =>{
    switch(action.type){
        case QUES_VIEW_REQUEST:
            return{
            ...state,
            payloadViewCount:action.payloadViewCount,
            isloadingCompleteViewCount:true

        }
        case QUES_VIEW_LOADING:
            return{
                ...state,
                payloadViewCount:{},
                isloadingCompleteViewCount: action.isloadingCompleteViewCount
        }
        case QUES_VIEW_LOADED:
            return{
                ...state,
                isloadingCompleteViewCount: action.isloadingCompleteViewCount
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