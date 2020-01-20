import {ANSWER_VIEW_REQUEST, ANSWER_VIEW_LOADING, ANSWER_VIEW_LOADED } from '../actions/answerScreen';

export const answerReducer = (state=[], action) =>{
    switch(action.type){
        case ANSWER_VIEW_REQUEST:
            return{
            ...state,
            payloadAllAnswer:action.payloadAllAnswer,
            isloadingAllAnswers:true

        }
        case ANSWER_VIEW_LOADING:
            return{
                ...state,
                payloadAllAnswer:{},
                isloadingAllAnswers: action.isloadingAllAnswers
        }
        case ANSWER_VIEW_LOADED:
            return{
                ...state,
                isloadingAllAnswers: action.isloadingAllAnswers
            }

        default:
        return state
        
    }

}