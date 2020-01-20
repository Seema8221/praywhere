import React from 'react';
import {View, StyleSheet, Text, TouchableOpacity, ScrollView, Image, ImageBackground} from 'react-native';
import { Searchbar } from 'react-native-paper';
import {nonFeaturedPlaces, setHomePropFeatured, dataStatusFeatured} from '../redux/actions/featuredPlaces';
import {connect} from 'react-redux';
import {NavigationEvents} from 'react-navigation';
import Loader from '../components/Loader';

class FeaturedPlacesList extends React.Component{
    state={
        search: '',
        firstQuery: '',
        backColor:'#ffffff',
    }
    componentDidMount(){
        this.props.nonFeaturedPlaces();
        this.props.dataStatusFeatured();
    }
    backNavigationApiCall=()=>{
        this.props.nonFeaturedPlaces();
        this.props.dataStatusFeatured();
    }
   
   
    render(){
        const { firstQuery } = this.state;
        console.log('this.props.navigation.getParam', this.props.navigation.getParam('featuredId'));
        const { navigate } = this.props.navigation;
        const { payloadFeatured, isloading} = this.props;
        console.log('payload', payloadFeatured);
        let showData = [];
        if(isloading){
            showData = payloadFeatured.length <= 0 ? [] : payloadFeatured.data.message

        }
        console.log('showData', showData);
        console.log('isloading', isloading);
        return(
            <ImageBackground source={require('../../assets/Images/header.png')} style={{ width: '100%'}}>
                <NavigationEvents onDidFocus={this.backNavigationApiCall} />

                <ScrollView contentContainerStyle={styles.contentContainer}>
                      {!isloading ? <Loader/>: 
                    
                        <View style={styles.container} backgroundColor={this.state.backColor}>
                        {/* Featured Prayer Places */}
                                {/* <Searchbar
                                    style={{borderRadius:25, marginTop:20, width:'90%', marginBottom:25}}
                                        placeholder="Search"
                                        onChangeText={query => { this.setState({ firstQuery: query }); }}
                                        value={firstQuery}
                                />
                                         */}

                        {showData.map((dataGet)=>(

              
                            <View style={styles.column}>
                                <TouchableOpacity onPress={() => navigate('FeaturedDetail', {featuredId:dataGet.id})}>
                                    <View style={styles.featuredBox}>
                                    
                                            <Image  style={styles.featuredImage} source={{uri:dataGet.image}} />

                                            <Text style={styles.boxTextTitle}>
                                                {dataGet.subject}
                                            
                                            </Text>
                                            <Text style={{fontSize:14, color:'#6A6B6E', marginBottom:5, padding:0}}>
                                                {dataGet.address}
                                            </Text>
                                            <Text style={styles.DateBadge}>
                                                {dataGet.updated_at}
                                            </Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        ))}  
                    </View>
                    }

                            
                </ScrollView>
            </ImageBackground>
        )
    }
}


function mapStateToProps(state){
    const {payloadFeatured,isloading} = state.featuredReducer;
    console.log('state.NonfeaturedReducer', state.featuredReducer);
    return{
        payloadFeatured:payloadFeatured,
        isloading:isloading,
    }

}
export default connect(mapStateToProps, {nonFeaturedPlaces, setHomePropFeatured, dataStatusFeatured})(FeaturedPlacesList);


const styles = StyleSheet.create({
    contentContainer: {
        paddingVertical: 30,
        borderTopLeftRadius:100,
        backgroundColor:'#fff'
    },
    container: {
         flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderTopLeftRadius:50,
        paddingLeft:10,
        paddingRight: 10,
        // backgroundColor:'#fff',
      
    },
    row:{
        flex:1,
        flexDirection: 'row',
        width: '100%',
        paddingTop:4,
        paddingBottom:9,
    },
    columnProfile:{
        flex: 1,
        flexDirection: 'column',
        padding:10,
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
        height:180,
        width:300,
        borderColor:'#E3E3E3',
        borderBottomEndRadius:7,
        borderBottomStartRadius:7,
        borderTopLeftRadius:7,
        borderTopRightRadius:7,
        paddingTop:20,
        alignItems: 'center',
        justifyContent: 'center',
        position:'relative',
        elevation:4,
        shadowOffset: { width: 0, height: 1 },
        shadowColor: "#EAEAEA",
        shadowOpacity: 0.8,
        shadowRadius: 2,
        marginTop:50,
        marginBottom:50
    },
    featuredImage:{
        height:150,
        width:250,
        marginTop:-100,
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
        color:'#6B6B6E'

    },
    DateBadge:{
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
        right:2,
        bottom:5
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
    viewMoreBtn: {
        color: '#fff',
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 7,
        paddingBottom: 7,
        paddingLeft: 15,
        paddingRight: 15,
        width: 150,
        textAlign: 'center',
        marginTop:20
    
      },


});