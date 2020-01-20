import axios from 'axios';
export const FEED_BACK_REQUEST = 'FEED_BACK_REQUEST';
export const FEED_BACK_LOADING = 'FEED_BACK_LOADING';
export const FEED_BACK_LOADED = 'FEED_BACK_LOADED';
import { Alert} from 'react-native';  



export async function feedbackDataSubmit(data){
    console.log('dataFeedBack', data);
   
    let  result ={status:false,'messageeeeeeeeeee':''};
    await axios.post('https://praywhere.up2mark.com/api/feedback', data).then((response)=>{
        console.log('response', response);
        console.log('response.statusssssssssss', response.status);
       
        if(response.status === 201)
        {
            console.log("I am in 201 condition");
            // alert(response.data.message);
            Alert.alert('Successfully Submitted !');
        }
        else{
            
            result.status = false;
            Alert.alert('Failed');
        }
        dispatch(setFeedBackProps(data)); 
        dispatch(dataStatus(FEED_BACK_LOADED, true)); 
        

    }).catch(function(error){
        if(error.response){
            console.log('error.response.data', error.response.data);
            Alert.alert(error.response.data.message);
            console.log('error.response.status', error.response.status);

        }});
        return result;
}



/*********** Setting Props ************/
function setFeedBackProps(data)
{
 
    return {
        type: FEED_BACK_REQUEST,
        payload: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=FEED_BACK_LOADING,status=false)
{
    return {
        type:type,
        isloadingComplete:status 
      };

}