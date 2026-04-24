import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Avatar, Button } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { AppNavigation } from '../types/Navigation'

const Feature1 = () => {
    const { navigate } = useNavigation<AppNavigation>()
    return <>
        <View style={{ alignItems: "flex-end", justifyContent: "space-between", height: "100%", padding: 50 }}>
            <View style={{ alignItems: "center", gap: 20 }}>
                <Avatar.Image size={200} source={{ uri: "https://static.vecteezy.com/system/resources/thumbnails/049/855/771/small/nature-background-high-resolution-wallpaper-for-a-serene-and-stunning-view-free-photo.jpg" }} />

                <Text style={{ textAlign: "center" }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore, ea.</Text>
            </View>
            <View style={{ flexDirection: "row", width: "100%", justifyContent: "space-between" }}>
                <Button onPress={() => navigate("landing")} mode='contained-tonal'>Skip</Button>
                <Button onPress={() => navigate("fe2")} mode='contained'>Next</Button>
            </View>
        </View>
    </>
}

export default Feature1

const styles = StyleSheet.create({})