import axios from "axios";
import {AsyncStorage} from 'react-native';
import {FETCHING_PEOPLE_REQUEST, FETCHING_PEOPLE_SUCCESS, FETCHING_PEOPLE_FAILURE} from './types';
import {notify} from 'react-notify-toast';

const SetToken = AsyncStorage.setItem('Token', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOlwvXC9sb2NhbGhvc3RcL3ByYXllcndoZXJlIiwiaWF0IjoxNTYyMjM5NzE4LCJuYmYiOjE1NjIyMzk3MTgsImV4cCI6MTU2Mjg0NDUxOCwiZGF0YSI6eyJ1c2VyIjp7ImlkIjoiMSJ9fX0.u8ac07_YW_qFqanB12EAIk2wfhV-tePgYy_meHhBPq0');

console.log('SetToken', SetToken);

//  AsyncStorage.getItem('Token', (err, result));

export const fetchingPeopleRequest = () =>({ type: FETCHING_PEOPLE_REQUEST});

export const fetchingPeopleSuccess = (json) => ({
    type: FETCHING_PEOPLE_SUCCESS, payload: json
});

export const fetchingPeopleFailure = (error) =>({
    type: FETCHING_PEOPLE_FAILURE,
    payload:error
    
});

export async function fetchPeople(data){
    console.log('data', data);
    let  result ={status:false,'message':''};
    // return dispatch => {
        // dispatch(fetchingPeopleRequest());  
          await axios.post('https://praywhere.up2mark.com/api/signup', data)
            .then((response) =>{
                console.log('response', response);
                if(response.status == 201){
                    alert('Success', 'successfull Response');

                }
                else{
                    alert('Some error occured','error');
                    result.status = false;
                }

            }).catch(function(error){
                console.log('error', error);
                notify.show(error, 'error');

            })
            return result;
        //     let json = await response.json();
        //     dispatch(fetchingPeopleSuccess(json));
        
        // catch(error){
        //     dispatch(fetchingPeopleFailure(error));

        // }
    // }
}