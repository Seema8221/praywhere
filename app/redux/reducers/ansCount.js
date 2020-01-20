import {ANS_COUNT_REQUEST, ANS_COUNT_LOADING, ANS_COUNT_LOADED} from '../actions/ansCount';

export const getAnsCountReducer = (state=[], action) =>{
    switch(action.type){
        case ANS_COUNT_REQUEST:
            return{
            ...state,
            payloadAnsCount:action.payloadAnsCount,
            isloadingAnsCount:true

        }
        case ANS_COUNT_LOADING:
            return{
                ...state,
                payloadAnsCount:{},
                isloadingAnsCount: action.isloadingAnsCount
        }
        case ANS_COUNT_LOADED:
            return{
                ...state,
                isloadingAnsCount: action.isloadingAnsCount
            }
   
        default:
        return state
        
    }

}