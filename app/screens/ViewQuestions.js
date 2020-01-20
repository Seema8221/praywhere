import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, TextInput, ScrollView, KeyboardAvoidingView} from 'react-native';
import ViewAnsVotesMark from '../components/ViewAnsVotesMark';
import { EvilIcons, Entypo} from '@expo/vector-icons';
import BadgeCom from '../components/Badge';
import Button from '../components/Button';
import Modal from "react-native-modal";
import {connect} from 'react-redux';
import {homeDataQuestionDetail, submitAnswer, dataStatus} from '../redux/actions/homeScreen';
import {quesViewCount, quesViewCountProps, dataStatusViewCount} from '../redux/actions/quesViewCount';
import Textarea from 'react-native-textarea';
import {getAnswerDisplay, setAnswerProp, dataStatusAnsDislay} from '../redux/actions/answerScreen';
import Loader from '../components/Loader';

class ViewQuestion extends React.Component{
    constructor(props) {
        super(props);
    }
    state = {
        isModalVisible: false,
        isModalVisibleLogin:false,
        username: '',
        password: '',
        ConfirmPwd:'',
        name: '',
        email: '',
        phone: '',
        NameError: '',
        EmailError:'',
        PhoneError:'',
        usernameError: '',
        PasswordError:'',
        ConfirmPwdError: '',
        success:'',
        Description:'',
        Error:'',
    };
    componentDidMount(){
        this.props.dataStatus();
        this.props.homeDataQuestionDetail(this.props.navigation.getParam('itemId'));
        console.log('this.props.navigation.getParam', this.props.navigation.getParam('itemId'));
        this.props.quesViewCount();
        this.props.dataStatusViewCount();

        //Getting All Answer List
        this.props.getAnswerDisplay(this.props.navigation.getParam('itemId'));
        this.props.dataStatusAnsDislay();
        console.log('this.props.navigation.getParam', this.props.navigation.getParam('itemId'));
    }
    backNavigationApiCall=()=>{
        this.props.getAnswerDisplay(this.props.navigation.getParam('itemId'));
        this.props.dataStatusAnsDislay();

    }
     
        toggleModal=()=>{
            this.setState({ isModalVisible: !this.state.isModalVisible });
        };

        toggleModalLogin=()=>{
            console.log('this.state.isModalVisible', this.state.isModalVisible);
            this.setState({ isModalVisibleLogin: !this.state.isModalVisibleLogin , 
                isModalVisible: this.state.isModalVisible
            });

        };

       //Validation Sign Up(Register)
       validate =()=>{

        const {name, email, phone, username, password, ConfirmPwd} = this.state;
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/ ;
        const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
        if(name == ""){
    
            this.setState({NameError: "Please Fill the First name"})
        }
        else if(email == ""){
        
            this.setState({EmailError: "Please Fill the Email"})
        }
        else if (emailRegex.test(email)== false){
            this.setState({EmailError: "Please Enter Valid Email"})

        }
        else if(phone == ""){
            this.setState({PhoneError: "Please Fill Phone Number"})

        }
        else if(phoneRegex.test(phone) == false){
            this.setState({PhoneError: "Please Enter Valid Phone Number"})

        }
        
        else if(username == ""){
            this.setState({usernameError: "Please Fill the Username"});

        }
        else if(password == ""){
            this.setState({PasswordError: "Please Fill Password"})

        }
        else if(password.length < 6){
            this.setState({PasswordError: "enter at least 6 digit!"})

        }
        else if (ConfirmPwd == ""){
            this.setState({ConfirmPwdError: "Please Fill Password"})

        }
        else if (password !== ConfirmPwd) { 
            this.setState({ConfirmPwdError: "Password and Confirm Password not matched"}) 
            
        } 
        else{
             alert("Please Your Form Is Submitted Successfully");
           
        }
        }

        loginvalidate=()=>{
            console.warn("I am Coming Here");
            const {username, password} = this.state;
        
            if(username == ""){
        
              this.setState({
                usernameError: "Please Fill the Username"
              })
        
            }
            else if(password == ""){
        
              this.setState({
                passwordError: "Please Fill the Password"
              })
        
            }
            else{
              console.log("Successfully Data FillUp");
            }
        
        
        }
        
        submitAnsEvent=()=>{
            const {answer} = this.state;
            if(answer == ""){
                this.setState({
                    Error:"Required"
                })
                
            }
            var ansInput={
                ask_question_id:this.props.navigation.getParam('itemId'),
                answer:this.state.Description,
            }
           
            submitAnswer(ansInput);
        }
  
    render(){
        const { navigate } = this.props.navigation;
        const { navigation, payload, isloadingComplete } = this.props;
        const {payloadViewCount, isloadingCompleteViewCount} = this.props;
        const {payloadAllAnswer, isloadingAllAnswers} = this.props;
         const itemId = navigation.getParam('itemId');
        console.log('itemId', itemId);
        console.log('payloaddddddddd', payload);
        console.log('isloadingComplete', isloadingComplete);

        let quesDetail=[];
        if(isloadingComplete){
            quesDetail = payload.length<=0 ? [] : payload.data.message;
            console.log('quesDetail', quesDetail);
        }

          //Getting Total View
          let viewCount = [];
          if(isloadingCompleteViewCount){
              viewCount = payloadViewCount.length <= 0 ? [] : payloadViewCount.data.message;
            
          }
          else{
              console.log('Data Loading');
          }
          console.log('viewCount', viewCount.length);

          //Getting All Answer List
          let ansArray = [];
          let quesData = '';
          if(isloadingAllAnswers){
              ansArray = payloadAllAnswer.length <= 0 ? [] : payloadAllAnswer.data.message
              quesData = payloadAllAnswer.length <= 0 ? [] : payloadAllAnswer.data.message[0].description
              console.log('ansArray', ansArray);
             console.log('ansArray', ansArray.length);
             console.log('quesData', quesData);
          }

        return(
                // <View style={{backgroundColor : '#F36523'}}>
                     <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column',justifyContent: 'center'}} behavior="padding" enabled   keyboardVerticalOffset={90}>
                        <ScrollView style={{ borderTopLeftRadius:80, backgroundColor:'#FFFFFF'}}>
                            <View style={[styles.container, {borderTopLeftRadius:80, backgroundColor:'#FFFFFF'}]}>
                                <View style={[styles.column, {marginTop:30}]}>
                                   
                                    { quesDetail.map((category)=>(

                                        <View>
                                            <View style={[styles.row, {marginTop:30}]}>
                                                <Text style={{backgroundColor:'#3BDD56', color:'#fff', padding:4, width:75, height:30, textAlign:'center'}}>{category.status}</Text>
                                                <Text style={{height:20, marginLeft:20}}>{category.updated_at}</Text>
                                            </View> 
                                            <View style={styles.column}>
                                                {/* <Text style={{fontSize:20, color:'#2D3237'}}>{category.description}</Text> */}

                                                {/* Getting All Answers List */}
                                                {!isloadingAllAnswers ? <Loader/> :
                                                    <View style={styles.col}>
                                                        <View style={styles.row}>
                                                            {/* <Text style={{flex:1, color:'#C1C1C1', fontWeight:'bold', fontSize:18, marginTop:10, marginRight:0, paddingRight:0, flexWrap:'wrap',}}>Ques:</Text> */}
                                                            <Text style={styles.questionCss}>{quesData}?</Text>
                                                        </View>
                                                        {ansArray.map((multiAnsRecieve)=>(
                                                        
                                                                <View style={[styles.row, {marginTop:6}]}>
                                                                        <Text style={{fontSize:22, color:'#C1C1C1', marginTop:3}}>{'\u2022'}</Text>
                                                                        <Text style={styles.ansCss}>{multiAnsRecieve.answer == null ? <Text>No Answer</Text>: multiAnsRecieve.answer}</Text>
                                                                </View>
                                                        ))}
                                                    
                                                    </View>
                                                }



                                                <Textarea
                                                    containerStyle={styles.textareaContainer}
                                                    style={styles.textarea}
                                                    onChangeText={this.onChange}
                                                    defaultValue={this.state.text}
                                                    maxLength={300}
                                                    placeholder={'Your Answer'}
                                                    placeholderTextColor={'#c7c7c7'}
                                                    // underlineColorAndroid={'#c7c7c7'}
                                                    onChangeText ={Description => this.setState({
                                                        Description
                                                    })}

                                                />
                                                 <Text style={{color: 'red', fontSize:20}}>{this.state.Error}</Text>


                                                {/* <TouchableOpacity style={[styles.chooseFileBtn, {marginTop:30}]} onPress={this.toggleModal}> */}
                                                <TouchableOpacity style={[styles.chooseFileBtn, {marginTop:30}]} onPress={this.submitAnsEvent}>
                                                    <Text style={{fontSize:15, color:'#fff', alignSelf:'center'}}>Submit your answer</Text>
                                                </TouchableOpacity> 
                                                
                                                <TouchableOpacity style={[styles.chooseFileBtn, {marginTop:20}]} onPress={()=> navigate('Invite')}>
                                                    <Text style={{fontSize:15, color:'#fff', alignSelf:'center'}}>Invite To My Place To Pray</Text>
                                                </TouchableOpacity>
                                                            

                                                {/* <Text style={{color:'#8B8F95'}}>1. Write an easy to understand title, including your location and country. e.g.</Text>
                                                    <View style={[styles.column, {marginTop:5, marginLeft:20}]}>
                                                        <Text style={{color:'#8B8F95'}}>
                                                            1. Where can i pray at West Mall (Singapore)?
                                                        </Text>
                                                        <Text style={{color:'#8B8F95'}}>
                                                            2. Any prayer room at NEX (Singapore)?
                                                        </Text>
                                                        <Text style={{color:'#8B8F95'}}>
                                                            3. Any prayer area around Cape Leeuwin (Perth, Australia)?
                                                        </Text>
                                                    </View>
                                                    <View style={styles.redColumn}>
                                                        <Button Text="Ask questions"/>
                                                        <Button Text="Guideline"/>
                                                
                                                    </View>  */}
                                                {/* <View style={styles.column}>
                                                    
                                                
                                                        <View style={styles.redColumn}>
                                                            <View style={styles.columnProfile}>
                                                            
                                                                    <Image  style={styles.userImage} source={{uri:category.image}} />
                                                                    <Text>PrayWhere</Text>
                                                                    <Text style={{backgroundColor:'#F36621', color:'#fff', padding:3,textAlign:'center', fontSize:12}}>Staff</Text>
                                                    

                                                            </View>
                                                            <View style={styles.yellowColumn}>
                                                                <TouchableOpacity style={styles.circleCss}>
                                                                    <Text style={styles.txtPadding}>
                                                                        {viewCount.length}</Text>
                                                                </TouchableOpacity>
                                                            
                                                                <Text style={styles.votes}>
                                                                    view
                                                                </Text>
                                                            
                                                            </View>
                                                            <View style={styles.yellowColumn}>
                                                                <ViewAnsVotesMark/>
                                                                
                                                                    <Text style={styles.votes}>answers</Text>
                                                            
                                                            </View>
                                                            <View style={styles.yellowColumn}>
                                                                <ViewAnsVotesMark/>
                                                                
                                                                    <Text style={styles.votes}>votes</Text>
                                                            
                                                            </View>
                                                         

                                                        </View>
                                                        
                                                
                                                    
                                                </View> */}
                                            
                                            </View>
                                        </View>
                                    ))}
                                    
                                    
                                </View>
                    
                                                            {/* Sign Up Modal */}
                        
                                <Modal isVisible={this.state.isModalVisible}>
                                        <View style={styles.modalBody}>
                                            <ScrollView contentContainerStyle={styles.contentContainer}>
                                                <View style={styles.container}>
                                                            <Text style={styles.heading}>Sign Up</Text>
                                                            <View style={styles.column}>
                                                            
                                                                    <View>
                                                                    
                                                                        <TextInput
                                                                            // value={this.state.name}
                                                                        
                                                                            placeholder={'Name'}
                                                                            style={styles.input}
                                                                            onChangeText ={name => this.setState({
                                                                                name
                                                                            })}

                                                                        />
                                                                        <Text style={{color: 'red', textAlign: 'left'}}>{this.state.NameError}</Text>
                                                                    </View>
                                                                    <View>
                                                                        <TextInput
                                                                            // value={this.state.email}
                                                                            placeholder={'Email'}
                                                                            style={styles.input}
                                                                            onChangeText ={email => this.setState({
                                                                                email
                                                                            })}
                                                                        />
                                                                        <Text style={{color: 'red', textAlign: 'left'}}>{this.state.EmailError}</Text>
                                                                    </View>
                                                                    <View>
                                                                        <TextInput
                                                                            // value={this.state.phone}
                                                                            onChangeText={phone => this.setState({ phone })}
                                                                            placeholder={'Phone No'}
                                                                            style={styles.input}
                                                                        />
                                                                        <Text style={{color: 'red', textAlign: 'left'}}>{this.state.PhoneError}</Text>
                                                                    </View>
                                                                    <View>
                                                                        <TextInput
                                                                            value={this.state.username}
                                                                            onChangeText={username=> this.setState({ username })}
                                                                            placeholder={'Username'}
                                                                            style={styles.input}
                                                                        />
                                                                        <Text style={{color: 'red', textAlign: 'left'}}>{this.state.usernameError}</Text>
                                                                    </View>

                                                                    <View>
                                                                        <TextInput
                                                                            // value={this.state.password}
                                                                            onChangeText={password => this.setState({ password })}
                                                                            placeholder={'Password'}
                                                                            secureTextEntry={true}
                                                                            style={styles.input}
                                                                        />
                                                                        <Text style={{color: 'red', textAlign: 'left'}}>{this.state.PasswordError}</Text>
                                                                    </View>
                                                                    <View>
                                                                        <TextInput
                                                                            
                                                                            onChangeText={ConfirmPwd => this.setState({ ConfirmPwd })}
                                                                            placeholder={'Confirm Password'}
                                                                            secureTextEntry={true}
                                                                            style={styles.input}
                                                                        />
                                                                        <Text style={{color: 'red', textAlign: 'left'}}>{this.state.ConfirmPwdError}</Text>
                                                                    </View>
                                                                    <View style={styles.divWrapperSpaceTop}>
                                                                        <View style={styles.divContent}>

                                                                            <TouchableOpacity style={styles.SpaceTop}
                                                                                onPress={this.validate}
                                                                            >
                                                                                <Text style={styles.guestUserBtn}>
                                                                                    Sign Up
                                                                                </Text>
                                                                            </TouchableOpacity>
                                                                        </View> 
                                                                        
                                                                            <View style={{ flex: 1, fontSize: 12, alignItems: 'flex-end'}}>
                                                                            
                                                                                    <Text style={styles.keywordColorWhite}>Already have an account</Text>
                                                                            
                                                                                    <TouchableOpacity onPress={this.toggleModalLogin}>
                                                                                        <Text style={styles.keywordColor}>Login</Text>
                                                                                    </TouchableOpacity>
                                                                            </View>
                                                                        

                                                                    </View>

                                                                    <View style={styles.divWrapperSpaceTop}>
                                                                        <View style={styles.divContent}>
                                                                            <TouchableOpacity style={styles.btnSpaceTop}>
                                                                                <Text style={styles.facebookBtn}>
                                                                                    <EvilIcons name="sc-facebook" style={styles.iconCss} />
                                                                                    Facebook
                                                                                </Text>
                                                                            </TouchableOpacity>

                                                                        </View>
                                                                        <View style={styles.divContent}>
                                                                            <TouchableOpacity style={styles.btnSpaceTop}>
                                                                                <Text style={styles.googleBtn}>
                                                                                    <Entypo name="google-" style={styles.iconCss} /> Google login
                                                                                </Text>
                                                                            </TouchableOpacity>

                                                                        </View>
                                                                        <View style={styles.divContent}>
                                                                            <TouchableOpacity style={styles.btnSpaceTop}>
                                                                                <Text style={styles.twitterBtn}>
                                                                                    <EvilIcons name="sc-twitter" style={styles.iconCss} /> Twitter login
                                                                                </Text>
                                                                            </TouchableOpacity>

                                                                        </View>
                                                                    
                                                                            
                                                                    </View>
                                                                        <TouchableOpacity style={{marginTop:0, alignSelf:'center'}} onPress={this.toggleModal}>
                                                                                <Text style={styles.close}>Close</Text> 
                                                                        </TouchableOpacity>

                                                        </View>

                                                    
                                                
                                                </View>
                                            
                                            </ScrollView>
                                                
                                        </View>
                                </Modal>




                                {/* LogIn Modal */}

                                    <Modal isVisible={this.state.isModalVisibleLogin}>
                                        <View style={styles.modalBody}>
                                            <View style={styles.container}>
                                                <Text style={styles.heading}>Sign in with</Text>

                                                <TextInput
                                                    
                                                    onChangeText={username => this.setState({ username })}
                                                    placeholder={'Username'}
                                                    style={styles.input}
                                                />
                                                <Text style={{color: 'red', textAlign: 'left'}}>{this.state.usernameError}</Text>


                                                <TextInput
                                                    
                                                    onChangeText={password => this.setState({ password })}
                                                    placeholder={'Password'}
                                                    secureTextEntry={true}
                                                    style={styles.input}
                                                />
                                                <Text style={{color: 'red', textAlign: 'left'}}>{this.state.passwordError}</Text>


                                                <View style={styles.divWrapperSpaceTop}>
                                                    <View style={styles.divContent}>
                                                        <Text style={styles.keywordColor}>Forget password</Text>
                                                        
                                                        <TouchableOpacity style={{marginTop:20}} onPress={this.loginvalidate}>
                                                            <Text style={styles.loginBtn}>
                                                                Login
                                                            </Text>
                                                        </TouchableOpacity>
                                                    </View>
                                                
                                                    <View>
                                                        <Text style={styles.keywordColorWhite}>
                                                        First time here?
                                                        </Text>
                                                    </View>
                                                    <View style={styles.divContentLeft}>
                                                        <TouchableOpacity onPress={() => navigate('Register')}>
                                                        <Text style={styles.keywordColor}>Register Here</Text>
                                                        </TouchableOpacity>
                                                    </View>

                                                </View>

                                                <View style={styles.divWrapper}>
                                                    <View style={[styles.divContent, {marginTop:-100}]}>
                                                        <TouchableOpacity style={styles.btnSpaceTop}>
                                                        <Text style={styles.facebookBtn}>
                                                            <EvilIcons name="sc-facebook" style={styles.iconCss} />
                                                            Facebook
                                                        </Text>
                                                        </TouchableOpacity>

                                                    </View>
                                                    <View style={[styles.divContent, {marginTop:-100}]}>
                                                        <TouchableOpacity style={styles.btnSpaceTop}>
                                                        <Text style={styles.googleBtn}>
                                                            <Entypo name="google-" style={styles.iconCss} /> Google login
                                                                        </Text>
                                                        </TouchableOpacity>

                                                    </View>
                                                    <View style={[styles.divContent, {marginTop:-100}]}>
                                                        <TouchableOpacity style={styles.btnSpaceTop}>
                                                        <Text style={styles.twitterBtn}>
                                                            <EvilIcons name="sc-twitter" style={styles.iconCss} /> Twitter login
                                                                            </Text>
                                                        </TouchableOpacity>

                                                    </View>
                                                
                                                

                                                </View> 
                                                <TouchableOpacity style={{marginTop:0, alignSelf:'center'}} onPress={this.toggleModalLogin}>
                                                        <Text style={styles.close}>Close</Text> 
                                                </TouchableOpacity>
                                                
                                            
                                            
                                            </View>
                                                    
                                        </View>
                                    </Modal>


                            
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                // </View>
        );
    }
}
// export default ViewQuestion;

function mapStateToProps(state){
    const { payload, isloadingComplete } = state.homeReducer;
    const{payloadViewCount, isloadingCompleteViewCount} = state.getViewCountReducer;
    const{payloadAllAnswer, isloadingAllAnswers} = state.answerReducer;
    console.log('state.answerReducer', state.answerReducer);
    return{
        payload:payload,
        isloadingComplete:isloadingComplete,
        payloadViewCount:payloadViewCount,
        isloadingCompleteViewCount:isloadingCompleteViewCount,
        payloadAllAnswer:payloadAllAnswer,
        isloadingAllAnswers:isloadingAllAnswers,
    }
}
export default connect(mapStateToProps, {
    homeDataQuestionDetail, dataStatus, submitAnswer, quesViewCount, quesViewCountProps, dataStatusViewCount,
    getAnswerDisplay, setAnswerProp, dataStatusAnsDislay
  })(ViewQuestion);

const styles = StyleSheet.create({
    contentContainer: {
        // paddingVertical: 20,
        marginBottom:50,
    },
    container: {
         flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        paddingLeft:15,
        paddingRight: 15,

    },
    questionCss:{
        fontSize:22,
        color:'#551A8B',
        fontWeight:'bold',
        flex:1,
        paddingLeft:0,
        marginLeft:0,
        alignSelf:'flex-start',
 
    },
    ansCss:{
        fontSize:18,
        fontWeight:'600',
        color:'#63737E',
        paddingVertical:5,
        marginVertical:0,
        paddingLeft:20,
    },
    column:{
        flex:1,
        flexDirection: 'column',
        width: '100%',
        paddingTop:4,
        paddingBottom:9

    },
    modalBody:{
        flex:1,
        flexDirection: 'column',
        width: '100%',
        paddingTop:4,
        paddingBottom:9,
        backgroundColor:'#fff'

    },
      chooseFileBtn:{
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 6,
        paddingBottom: 6,
        width: '100%',
        color:'#fff',
    },
    close:{
        borderRadius: 20,
        backgroundColor: '#007ED7',
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 10,
        paddingRight: 10,
        width: 100,
        height:30,
        textAlign: 'center',
        marginTop:50,
        color:'#fff'
        

    },
    row:{
        flex:1,
        flexDirection: 'row',
      
        width: '100%',
    },
    redColumn:{
        flex:1,
        flexDirection: 'row',
        padding:2

    },
    userImage:{
        height:50,
        width:50,
        borderRadius:50,
    },
       
    yellowColumn:{
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop:10,
        marginTop:40
       
    
    },
    votes:{
        fontSize:9,
        marginTop:15,
        padding:2

    },
    columnProfile:{
        flexDirection: 'column',
        padding:10

    },

    input: {
        width: 310,
        height: 35,
        padding: 10,
        // marginBottom: 10,
        borderBottomColor: '#F5F5F5',
        borderBottomWidth: 1,
        // color:'#fff'

    },
    heading: {
        fontSize: 25,
        color: '#292929',
        fontWeight:'bold',
        paddingTop: 10,
        marginBottom: 0
    },
    divWrapper: {
        flex: 1,
        flexDirection: 'row'
    },
    divContent: {
        flex: 1,
        fontSize: 12,
        alignItems: 'flex-start'
    },
    content: {
        height: '100%',
        width: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        color: 'white'
    },
    keywordColorWhite: {
        color: '#fff',
        fontSize: 11
    },
    keywordColor: {
        color: '#F36B29',
        fontSize: 12,
        fontWeight: 'bold'
    },
    divWrapperSpaceTop: {
        flex: 1,
        flexDirection: 'row',
        marginTop: 10,
    },
    guestUserBtn: {
        color: '#fff',
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 5,
        paddingBottom: 10,
        paddingLeft: 20,
        paddingRight: 20,
        width: 150,
        textAlign: 'center',
    
    },
    SpaceTop:{
        marginTop:15
    },
    iconCss: {
        color: '#fff',
        fontSize: 14,
    
    },
    facebookBtn: {
        backgroundColor: '#517CC0',
        color: '#fff',
        paddingTop: 5,
        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: 5,
        fontSize: 10,
      },
      googleBtn: {
        backgroundColor: '#E04A32',
        color: '#fff',
        paddingTop: 5,
        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: 5,
        fontSize: 8,
        // marginLeft: 5,
        // marginRight: 5,
      },
      twitterBtn: {
        backgroundColor: '#65CDF4',
        color: '#fff',
        paddingTop: 5,
        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: 5,
        fontSize: 10,
      },
      btnSpaceTop:{
          marginTop:30
      },
      loginBtn: {
        color: '#fff',
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 18,
        paddingRight: 18,
        width: 85,
        textAlign: 'center',
    },
    textareaContainer: {
        height: 100,
        padding: 5,
        borderWidth:1,
        borderColor:'#CCCCCC',
        marginTop:20,
        
      },
      textarea: {
        textAlignVertical: 'top',  // hack android
        height: 170,
        fontSize: 14,
        color: '#333',
      },
      circleCss: {
        borderWidth:1,
        borderColor:'#EEEFF3',
        borderRadius:50,
        height:30,
        width:30
    },
    txtPadding:{
        fontSize:12,
        padding:5
    },


})