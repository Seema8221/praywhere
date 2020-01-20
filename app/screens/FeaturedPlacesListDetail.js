import React from 'react';
import { TextInput, View, StyleSheet, Text, ImageBackground, TouchableOpacity, ScrollView, Image} from 'react-native';
import { Feather} from '@expo/vector-icons';
import { Video } from 'expo';
import VideoPlayer from '@expo/videoplayer';
import {featuredDetailPlaces, setHomePropFeatured, dataStatusFeatured} from '../redux/actions/featuredPlaces';
import {connect} from 'react-redux';

class FeaturedPlacesListDetail extends React.Component{
    componentDidMount(){
        this.props.dataStatusFeatured();
        this.props.featuredDetailPlaces(this.props.navigation.getParam('featuredId'));
    }
   
    render(){
        // const {navigation} = this.props;
        const{isloading, payloadFeatured} = this.props;
        console.log('payloadFeaturedInRender', payloadFeatured);
        console.log('this.props.navigation.getParam', this.props.navigation.getParam('featuredId'));

        let detail = [];
        if(isloading){
            detail = payloadFeatured.length <= 0 ? [] : payloadFeatured.data.message
        }
        
        return(
            <ScrollView contentContainerStyle={styles.contentContainer}>
                <View style={styles.container}>
                    {detail.map((detailData)=>(
                        
                        <View style={styles.column}>
                            <View style={styles.featuredBox}>
                                    
                                    <Image  style={styles.featuredImage} source={{uri:detailData.image}} />

                        
                                        <Text style={styles.boxTextTitle}>
                                            {detailData.subject}
                                        
                                        </Text>
                                        <Text style={{fontSize:14, color:'#6A6B6E', marginBottom:5, padding:0, alignSelf:'flex-start'}}>
                                            {detailData.address}
                                        </Text>
                                    
                                        {/* <Text style={{alignSelf:'flex-start'}}> 
                                            <Feather name="clock"/> 01:AM
                                          
                                        
                                        </Text> */}
                                        <Text style={styles.DateBadgeDetail}>
                                            {detailData.updated_at}
                                        </Text> 
                                        <Text style={{marginTop:50}}>
                                            {detailData.description}
                                        </Text>
                                       

                                        {/* <View style={{width:'100%', height:200, marginTop:20}}>
                                            <VideoPlayer
                                                videoProps={{
                                                    shouldPlay: true,
                                                     resizeMode: Video.RESIZE_MODE_CONTAIN,
                                                    // resizeMode: 'contain',
                                                    source: {
                                                    uri: 'https://youtu.be/FUiu-cdu6mA',
                                                    },
                                                }}
                                                isPortrait={true}
                                                playFromPositionMillis={0}
                                               
                                            />
                                        </View>*/}
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        )
    }
}

// export default FeaturedPlacesListDetail;

function mapStateToProps(state){
    const{payloadFeatured, isloading} = state.featuredReducer;
    console.log('state.featuredReducer', state.featuredReducer);
    return{
        payloadFeatured:payloadFeatured,
        isloading:isloading,
    }

}
export default connect(mapStateToProps, {featuredDetailPlaces, setHomePropFeatured, dataStatusFeatured})(FeaturedPlacesListDetail);



const styles = StyleSheet.create({
    contentContainer: {
        paddingVertical: 20
    },
    container: {
         flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        paddingLeft:10,
        paddingRight: 10,

    },
    row:{
        flex:1,
        flexDirection: 'row',
        width: '100%',

    },
    columnProfile:{
        flex: 1,
        flexDirection: 'column',
        padding:10

    },
    columnBadge:{
        flex: 5,
        flexDirection: 'column'

    },
    column:{
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop:100
    },
    redColumn:{
        flexDirection: 'row',
        padding:2

    },
    
    yellowColumn:{
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop:10
       
    
    },
    votes:{
        fontSize:9,
        marginTop:12,
        padding:2

    },
    featuredBox:{
        // height:500,
        width:300,
        borderColor:'#E3E3E3',
        borderBottomEndRadius:7,
        borderBottomStartRadius:7,
        borderTopLeftRadius:7,
        borderTopRightRadius:7,
        marginTop:0,
        alignItems: 'center',
        justifyContent: 'center',
        position:'relative',
        elevation:4,
        shadowOffset: { width: 0, height: 1 },
        shadowColor: "#EAEAEA",
        shadowOpacity: 0.8,
        shadowRadius: 2,
        padding:25,

    },
    featuredImage:{
        height:150,
        width:250,
        marginTop:-80,
        borderRadius:10
    },
    titlePadding:{
        paddingTop:20,
        paddingBottom:60,
        fontSize:17,
        fontWeight: 'bold',
        color:'#6B6B6E'

    },
    boxTextTitle:{
        paddingTop:0,
        paddingBottom:0,
        fontSize:20,
        fontWeight: 'bold',
        color:'#6B6B6E',
        alignSelf:'flex-start'
       

    },
    DateBadgeDetail:{
        fontSize:10,
        color:'#fff',
        backgroundColor:'#F36523',
        paddingTop:5,
        paddingBottom:5,
        paddingLeft:10,
        paddingRight:10,
        borderTopLeftRadius:10,
        borderBottomLeftRadius:10,
        position:'absolute',
        right:0,
        top:150,
        elevation:6,
        shadowOffset: { width: 0, height: 2 },
        shadowColor: "#EAEAEA",
        shadowOpacity: 0.8,
        shadowRadius: 2,

    },
    userImage:{
        height:50,
        width:'100%',
        resizeMode: 'contain',
    },
    txtSize:{
        fontSize:8,
        textAlign:'left',
        
    },
    flexCss:{
        flex:1
    },
    // New
    txtLeft:{
        alignItems:'flex-start',
        justifyContent:'flex-start'
    },
    iconCss: {
        color: '#fff',
        fontSize: 14,
    
    },
});