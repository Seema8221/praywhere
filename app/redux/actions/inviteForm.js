// import axios from '../tokenConf';
import axios from 'axios';
export const INVITE_FORM_REQUEST = 'INVITE_FORM_REQUEST';
export const INVITE_FORM_LOADING = 'INVITE_FORM_LOADING';
export const INVITE_FORM_LOADED = 'INVITE_FORM_LOADED';
import {AsyncStorage, Alert} from 'react-native';

export async function inviteFormSubmit(data){
    const token =  await AsyncStorage.getItem('responseToken');
   
    let  result ={status:false,'messageeeeeeeeeee':''};
    await axios.post('https://praywhere.up2mark.com/api/inviteusers', data, { headers: { Authorization: 'Bearer ' + token} }).then((response)=>{
        console.log('InviteResponse', response);
        console.log('response.statusssssssssss', response.status);
       
        if(response.status === 201)
        {
            console.log("I am in 201 condition");
            Alert.alert("Successfully Submitted");
        
        }
        else{

            result.status = false;
            Alert.alert("Failed");
        }
        dispatch(setInviteProp(data)); 
        dispatch(dataInviteStatus(INVITE_FORM_LOADED, true)); 
        

    }).catch(function(error){
        if(error.response){
          
            
            console.log('error.response.status', error.response.status);
            if(error.response.status== 401)
            {
                Alert.alert(error.response.data.message);
            }
            else{
                Alert.alert("Getting Some error");

            }

        }});
        return result;
}



/*********** Setting Props ************/
function setInviteProp(data)
{
 
    return {
        type: INVITE_FORM_REQUEST,
        payloadInvite: data
      };

}

/******** Loading Status *********/
export function dataInviteStatus(type=INVITE_FORM_LOADING,status=false)
{
    return {
        type:type,
        isloadingInvite:status
      };

}