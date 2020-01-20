// import axios from '../tokenConf';
import axios from 'axios';
export const LOGOUT_REQUEST = 'LOGOUT_REQUEST';
export const LOGOUT_LOADING = 'LOGOUT_LOADING';
export const LOGOUT_LOADED = 'LOGOUT_LOADED';



//Home Question Actions
export function logOutRequest(){
 
    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
         axios.get('https://praywhere.up2mark.com/api/logout')
        .then((response)=>{

             console.log('Getting questions List', response);
            dispatch(setLogOutProp(response)); 
            dispatch(dataStatus(LOGOUT_LOADED, true)); 
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.status);
                result.status = false;
            }
        
            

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
function setLogOutProp(data)
{
 
    return {
        type: LOGOUT_REQUEST,
        payload: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=LOGOUT_LOADING,status=false)
{
    return {
        type:type,
        isloadingComplete:status 
      };

}