import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';


export default function TabOneScreen() {
  
  const [dogImageUrl, setDogImageUrl] = useState<string | null>(null);

  
  const fetchRandomDogImage = async () => {
    try {
      const response = await fetch('https://dog.ceo/api/breeds/image/random');
      const data = await response.json();

      
      setDogImageUrl(data.message);
    } catch (error) {
      console.error('Ocorreu um erro ao buscar a imagem do cachorro:', error);
    }
  };

  
  useEffect(() => {
    fetchRandomDogImage();
  }, []);

  return (
    <View style={styles.screenContainer}>
      {}
      {dogImageUrl && (
        <Image
          source={{ uri: dogImageUrl }}
          style={styles.dogImage}
          resizeMode="cover"
        />
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,                           
    justifyContent: 'center',         
    alignItems: 'center',             
    backgroundColor: '#556B2F',       
  },
  dogImage: {
    width: 300,
    height: 300,
    borderRadius: 16,                 
  },
});
