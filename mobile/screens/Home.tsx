import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Button, Card, IconButton, TextInput } from 'react-native-paper'
import z from 'zod'
import { CREATE_TODO_REQUEST } from '../types/Todo'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAddTodoMutation, useGetTodoQuery, useLazyGetTodoQuery, useUpdateTodoMutation } from './../redux/todo.api'
import { env } from '../config/env'
import { Item } from 'react-native-paper/lib/typescript/components/Drawer/Drawer'

const Home = () => {
    const [addtodo, { isLoading: addLoading }] = useAddTodoMutation()
    // const { data } = useGetTodoQuery()
    const [readTodo, { data, isLoading }] = useLazyGetTodoQuery()
    const [updateTodo] = useUpdateTodoMutation()


    const Schema = z.object({
        task: z.string().min(3),
        description: z.string().min(3),
        priority: z.string().min(3),
        user_id: z.number()
    }) satisfies z.ZodType<CREATE_TODO_REQUEST>

    const { control, setValue, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: { user_id: 1 },
        resolver: zodResolver(Schema)
    })
    const handleFormSubmit = async (todoData: CREATE_TODO_REQUEST) => {
        try {
            await addtodo(todoData).unwrap()
            console.log("todo add success")
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        readTodo()
    }, [])

    return <>
        <View style={{ padding: 20, marginTop: 20, flex: 3 }}>
            {/* <Card>
                <Card.Content style={{ gap: 20 }}>
                    <TextInput onChangeText={val => setValue("task", val)} mode='outlined' placeholder='Enter Your Task' />
                    <TextInput onChangeText={val => setValue("description", val)} mode='outlined' placeholder='Enter Your Description' />
                    <TextInput onChangeText={val => setValue("priority", val)} mode='outlined' placeholder='Enter Your Priority' />
                    <Button onPress={handleSubmit(handleFormSubmit)} mode='contained'>Add Task</Button>
                </Card.Content>
            </Card> */}
            <Card>
                <Card.Content style={{ gap: 20 }}>
                    <Text>{env.APP_URL}</Text>
                    {/* <Controller name='task' control={control}
                        render={({ field: { onChange, value } }) => <TextInput onChangeText={onChange} value={value} mode='outlined' placeholder='Enter Your Task' />} />
                    <TextInput onChangeText={val => setValue("description", val)} mode='outlined' placeholder='Enter Your Description' />
                    <TextInput onChangeText={val => setValue("priority", val)} mode='outlined' placeholder='Enter Your Priority' /> */}
                    {
                        ["task", "description", "priority"].map((item: any) => <Controller
                            key={item}
                            name={item}
                            control={control}
                            render={({ field: { onChange, value } }) => <TextInput
                                onChangeText={onChange}
                                value={value}
                                mode='outlined'
                                placeholder='Enter Your Task'
                            />}
                        />)
                    }

                    <Button onPress={handleSubmit(handleFormSubmit)} mode='contained'>Add Task</Button>
                </Card.Content>
            </Card>

            <FlatList
                refreshControl={<RefreshControl refreshing={isLoading} onRefresh={readTodo} />}
                data={data?.result}
                renderItem={({ item }) => <Card style={{ marginVertical: 30, backgroundColor: item.complete ? "green" : "" }}>
                    <Card.Title title={item.task} />
                    <Card.Content style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                        <View>
                            <Text>{item.description}</Text>
                        </View>
                        <View style={{ flexDirection: "row" }}>
                            <IconButton mode='contained' icon="check" />
                            <IconButton mode='contained' icon="pencil" />
                            <IconButton mode='contained' icon="trash-can" />
                        </View>
                    </Card.Content>
                </Card>}
                keyExtractor={item => item._id as unknown as string}
            />
        </View>
    </>
}

export default Home

const styles = StyleSheet.create({})