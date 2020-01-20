import React from 'react';
import { TextInput, View, StyleSheet, Text, TouchableOpacity, ScrollView} from 'react-native';
import Textarea from 'react-native-textarea';
import {connect} from 'react-redux';
import {feedbackDataSubmit, dataStatus} from '../redux/actions/feedBack'
class FeedBackForm extends React.Component{
    constructor(props) {
        super(props);
        
    
        this.state = {
          name: '',
          email:'',
          feedBack:'',
          Error:''
        };
    }




    
     
    _feedBackSubmit=()=>{
        const {name, email, feedBack} = this.state;
        emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/ 
        console.log("FeedBack Submit");
      
        if(name == ""){
            this.setState({
                Error:"Please Enter Name"

            })

        }
        else if(email == ""){
            this.setState({
                Error:"Please Enter Email"
            })

        }
        else if (emailRegex.test(email)== false){
            this.setState({Error: "Please Enter Valid Email"})

        }
        else if(feedBack == ""){
            this.setState({
                Error:"Please Enter Feedback"
            })

        }
        const feedBackData = {
            name: this.state.name,
            email: this.state.email,
            message:this.state.feedBack,
        
        }
        console.log('this.state.name', this.state.name);
        
        feedbackDataSubmit(feedBackData);

    }
    render(){
        const {name, email, feedBack} = this.state
        return(
                <View style={{backgroundColor : '#F36523'}}>
                    <ScrollView style={{ borderTopLeftRadius:100, backgroundColor:'#FFFFFF'}}>
                            <View style={[styles.container,  {borderTopLeftRadius:100, backgroundColor:'#FFFFFF'}]}>
                                <View style={styles.column}>
                                    <Text style={{color:'red', textAlign:'center'}}>{this.state.Error}</Text>
                                        <TextInput
                                        placeholder={'Your Name'}
                                        style={styles.input}
                                        value={name}
                                        onChangeText={name => this.setState({ name })}
                                        />
                                    
                                        <TextInput
                                        placeholder={'Your Email'}
                                        style={styles.input}
                                        value={email}
                                        onChangeText={email => this.setState({email})}
                                        />
                                  
                                                <Textarea
                                                    containerStyle={styles.textareaContainer}
                                                    style={styles.textarea}
                                                    onChangeText={this.onChange}
                                                    defaultValue={this.state.text}
                                                    maxLength={250}
                                                    placeholder={'Your Feedback'}
                                                    placeholderTextColor={'#c7c7c7'}
                                                    onChangeText={feedBack => this.setState({feedBack})}

                                                />

                                        <TouchableOpacity onPress={this._feedBackSubmit} style={styles.chooseFileBtn}>
                                            <Text style={{fontSize:14, color:'#fff'}}>Submit</Text>
                                        </TouchableOpacity>
                                </View>
                            </View>
                    </ScrollView>
                </View>
        );
    }
}
// export default FeedBackForm;

function mapStateToProps(state){
    const{payload, isloadingComplete} = state.feedBackReducer;
    console.log('state.feedBackReducer', state.feedBackReducer);
    return{
        payload:payload,
        isloadingComplete:isloadingComplete
    }
}
export default connect(mapStateToProps, {feedbackDataSubmit, dataStatus})(FeedBackForm);


const styles = StyleSheet.create({
    container: {
         flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        paddingLeft:10,
        paddingRight: 10,
        backgroundColor:'#FFFFFF',
    },
    column:{
        flex:1,
        flexDirection: 'column',
        width: '100%',
        paddingTop:4,
        paddingBottom:9

    },
    input: {

        width: '100%',
        height: 50,
        padding: 10,
        marginBottom: 20,
        borderBottomColor: '#CBCBCB',
        borderBottomWidth: 1,
    
      },
      chooseFileBtn:{
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 18,
        paddingRight: 18,
        width: 85,
        height:35,
        textAlign: 'center',
        marginTop:50

      },
      textareaContainer:{
          borderWidth:1,
          borderColor:'#CCCCCC',
          marginTop:30,
          padding:15,
      }

})