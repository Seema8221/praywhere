// import axios from '../tokenConf';
import axios from 'axios';
export const GET_CITY_LIST_REQUEST = 'GET_CITY_LIST_REQUEST';
export const GET_CITY_LIST_LOADING = 'GET_CITY_LIST_LOADING';
export const GET_CITY_LIST_LOADED = 'GET_CITY_LIST_LOADED';

//Get State List
// export function getCityList(id){
   
//     let  result ={status:false,'messageeeeeeeeeee':''};
//     return function(dispatch) {
//          axios.get('https://praywhere.up2mark.com/api/getcities?sid=' + id)
//         .then((response)=>{

//              console.log('Getting State List', response);
           
//             if(response.status === 200)
//             {
//                 console.log('Status',response.data.status);
//             }
//             else{
//                 console.warn('Some Error Occured', response.status);
//                 result.status = false;
//             }
//             dispatch(cityProps(response)); 
//             dispatch(dataStatusCity(GET_CITY_LIST_LOADED, true)); 
            

//         }).catch(function(error){
//             if(error.response){
//                 // console.log('error.response.data', error.response.data);
//                 alert(error.response.data.message);
//                 // console.log('error.response.status', error.response.status);

//             }});
//             return result;
//     }
// }


export function getCityOnSearch(id, cityName){

    console.log('cityId', id);
    console.log('cityName', cityName)
     let  result ={status:false,'messageeeeeeeeeee':''};
     return function(dispatch) {
          axios.get('https://praywhere.up2mark.com/api/getcities?sid=' + id + '&value=' + cityName)
         .then((response)=>{
 
              console.log('Getting City List', response);
            
             if(response.status === 200)
             {
                 console.log('Status',response.data.status);
             }
             else{
                 console.warn('Some Error Occured', response.status);
                 result.status = false;
             }
             dispatch(cityProps(response)); 
             dispatch(dataStatusCity(GET_CITY_LIST_LOADED, true)); 
             
 
         }).catch(function(error){
             if(error.response){
                 // console.log('error.response.data', error.response.data);
                 alert(error.response.data.message);
                 // console.log('error.response.status', error.response.status);
 
             }});
             return result;
     }
 }
 






/*********** Setting Props ************/
function cityProps(data)
{
 
    return {
        type: GET_CITY_LIST_REQUEST,
        payloadCityList: data
      };

}

/******** Loading Status *********/
export function dataStatusCity(type=GET_CITY_LIST_LOADING, status=false)
{
    return {
        type:type,
        isloadingCity:status 
      };

}