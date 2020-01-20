// import axios from '../tokenConf';
import axios from 'axios';
export const GET_STATE_LIST_REQUEST = 'GET_STATE_LIST_REQUEST';
export const GET_STATE_LIST_LOADING = 'GET_STATE_LIST_LOADING';
export const GET_STATE_LIST_LOADED = 'GET_STATE_LIST_LOADED';

//Get State List
// export function getStateList(id){
//     console.log('id', id);
   
//     let  result ={status:false,'messageeeeeeeeeee':''};
//     return function(dispatch) {
//          axios.get('https://praywhere.up2mark.com/api/getstates?cid=' + id)
//         .then((response)=>{

//              console.log('Getting State List', response);
           
//             if(response.status === 200)
//             {
//                 console.log('Status', response.status);
//             }
//             else{
//                 console.warn('Some Error Occured', response.status);
//                 result.status = false;
//             }
//             dispatch(StateProps(response)); 
//             dispatch(dataStateStatus(GET_STATE_LIST_LOADED, true)); 
            

//         }).catch(function(error){
//             if(error.response){
//                 // console.log('error.response.data', error.response.data);
//                 alert(error.response.data.message);
//                 // console.log('error.response.status', error.response.status);

//             }});
//             return result;
//     }
// }


export function getStateOnSearch(id, stateName){
    var request = {
        id: id,
        name:stateName
      };
    console.log('iddddddddddddddddddddddd', id);
    console.log('stateName', stateName)
     let  result ={status:false,'messageeeeeeeeeee':''};
     return function(dispatch) {
          axios.get('https://praywhere.up2mark.com/api/getstates?cid=' + id + '&value=' + stateName)
         .then((response)=>{
 
              console.log('Getting State List', response);
            
             if(response.status === 200)
             {
                 console.log('Status',response.data.status);
             }
             else{
                 console.warn('Some Error Occured', response.status);
                 result.status = false;
             }
             dispatch(StateProps(response)); 
             dispatch(dataStateStatus(GET_STATE_LIST_LOADED, true)); 
             
 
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
function StateProps(data)
{
 
    return {
        type: GET_STATE_LIST_REQUEST,
        payloadStateList: data
      };

}

/******** Loading Status *********/
export function dataStateStatus(type=GET_STATE_LIST_LOADING, status=false)
{
    return {
        type:type,
        isloadingState:status 
      };

}