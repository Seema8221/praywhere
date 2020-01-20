import {GET_CITY_LIST_REQUEST, GET_CITY_LIST_LOADING, GET_CITY_LIST_LOADED} from '../actions/getCity';

export const getCityReducer = (state=[], action) =>{
    switch(action.type){
        case GET_CITY_LIST_REQUEST:
            return{
            ...state,
            payloadCityList:action.payloadCityList,
            isloadingCity:true

        }
        case GET_CITY_LIST_LOADING:
            return{
                ...state,
                payloadCityList:{},
                isloadingCity: action.isloadingCity
        }
        case GET_CITY_LIST_LOADED:
            return{
                ...state,
                isloadingCity: action.isloadingCity
            }
   
        default:
        return state
        
    }

}