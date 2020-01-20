import {INVITE_FORM_REQUEST, INVITE_FORM_LOADING, INVITE_FORM_LOADED} from '../actions/inviteForm';

export const inviteFormReducer = (state=[], action) =>{
    switch(action.type){
        case INVITE_FORM_REQUEST:
            return{
            ...state,
            payloadInvite:action.payloadInvite,
            isloadingInvite:true

        }
        case INVITE_FORM_LOADING:
            return{
                ...state,
                payloadInvite:{},
                isloadingInvite: action.isloadingInvite
        }
        case INVITE_FORM_LOADED:
            return{
                ...state,
                isloadingInvite: action.isloadingInvite
            }
        default:
        return state
        
    }

}