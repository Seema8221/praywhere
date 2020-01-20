import axios from 'axios';
export const REGISTERATION_MY_REQUEST = 'REGISTERATION_MY_REQUEST';
export const REGISTERATION_LOADING = 'REGISTERATION_LOADING';
export const REGISTERATION_LOADED = 'REGISTERATION_LOADED';
// any js module
import NavigationService from '../../screens/NavigationService';

export async function createRegisterService(data){
    console.log('data', data);
   
    let  result ={status:false,'messageeeeeeeeeee':''};
    await axios.post('https://praywhere.up2mark.com/api/signup', data).then((response)=>{
        // const { navigate } = this.props.navigation;
        console.log('response', response);
        console.log('response.statusssssssssss', response.status);
       
        if(response.status === 201)
        {
        
            console.log('NavigationService.navigate',  NavigationService.navigate('Login'));
        }
        else{
            console.warn('Some Error Occured');
            result.status = false;
            alert('Register Failed');
        }
        dispatch(setRegisterProp(data)); 
        dispatch(dataStatus(REGISTERATION_LOADED, true)); 
        

    }).catch(function(error){
        if(error.response){
            console.log('error.response.data', error.response.data);
            alert(error.response.data.message);
            console.log('error.response.status', error.response.status);

        }});
        return result;
}



/*********** Setting Props ************/
function setRegisterProp(data)
{
 
    return {
        type: REGISTERATION_MY_REQUEST,
        payload: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=REGISTERATION_LOADING,status=false)
{
    return {
        type:type,
        isloadingComplete:status 
      };

}