import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Avatar, Button } from 'react-native-paper'
import { AppNavigation } from '../types/Navigation'

const Feature3 = () => {
    const { navigate } = useNavigation<AppNavigation>()
    return <>
        <View style={{ alignItems: "flex-end", justifyContent: "space-between", height: "100%", padding: 50 }}>
            <View style={{ alignItems: "center", gap: 20 }}>
                <Avatar.Image size={200} source={{ uri: "https://static.vecteezy.com/system/resources/thumbnails/049/855/771/small/nature-background-high-resolution-wallpaper-for-a-serene-and-stunning-view-free-photo.jpg" }} />

                <Text style={{ textAlign: "center" }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore, ea.</Text>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", width: "100%" }}>
                {/* <Button onPress={() => navigate("fe2")} mode='outlined'>prev</Button> */}
                <Button style={{ width: "100%" }} onPress={() => navigate("login")} mode='contained'>Get Started</Button>
            </View>
        </View>
    </>
}

export default Feature3

const styles = StyleSheet.create({})