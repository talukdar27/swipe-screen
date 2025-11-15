import { View, Text, TouchableOpacity} from 'react-native'
import React from 'react'

const MatchScreen = () => {
  return (
    <View className='flex-1 flex items-center justify-center gap-12 px-4'>
      <Text className='font-cormorant-bold text-5xl'>Yay, It's A Match</Text>
      <Text className='text-center text-xl font-cormorant-bold px-12'>You're one step away from securing this project - you got this!</Text>
      <View className='flex items-center gap-4'>
        <TouchableOpacity className='bg-primary py-4 px-12 rounded-2xl'>
          <Text className='text-surface font-extrabold text-xl'>Meet Your Client</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text className='underline text-lg'>Not now, I'll do it later.</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default MatchScreen