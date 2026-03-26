import { useRoute, useNavigation } from "@react-navigation/native";
import { useAuth } from "../../hooks/useAuth";
import {formatToBRL} from "@utils/formatter"

import { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

import { doc, getDoc , updateDoc} from "firebase/firestore";
import { db } from "../../config/firebase";

import { Image } from "react-native";
import { Container, ScrollContainer } from "src/styles/global";
import { Text } from "@components/Text/Text";
import { InputField } from "../../components/Input/InputField";
import { Box,  ButtonContainer } from "@screens/TransactionDetails/style";
import { useFlashMessage } from "../../hooks/useFlashMessage";
import { Button } from "../../components/Button/Button";
import { DetailsContainer } from "./style";


export function ProductDetails(){
    const { user } = useAuth();
    
    const route = useRoute()
    const { productId } = route.params;
    const navigation = useNavigation();

    const [product, setProduct] = useState();

    const [name, setName] = useState("");
    const [stock, setStock] = useState(0);
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState("");
    
    const { showFlashMessage } = useFlashMessage();

    async function getProduct() {
        try{
            const productRef = doc(db, "company", user?.uid, "products", productId);

            const snapshot = await getDoc(productRef);

            if (snapshot.exists()) {
                const data = snapshot.data();

                setProduct({ id: snapshot.id, ...data });

                setName(data.name || "");
                setStock(data.stock || "");
                setPrice(String(data.price || ""));
                setDescription(data.description || "");
                setCategory(data.category || "");
                setImage(data.image || "");

            }
            else {
                console.log("Produto não encontrado");
            }
        } catch(error){
            console.error("Erro ao buscar transação:", error);
        }
    }

    useFocusEffect(
        useCallback(() => {
            getProduct();
        }, [productId])
    );


    return (
        <ScrollContainer>
            <Text variant="title">Detalhes do produto</Text>

            <Container>
                <DetailsContainer>
                    <Image source={{uri: image}} style={{ width: '100%', height: '60%', borderRadius: 8, resizeMode: 'cover' }}/>

                    <Box style={{marginTop: 10}}>
                        <Text variant="subtitle">Nome do produto:</Text>
                        <Text>{product?.name}</Text>
                    </Box>

                    <Box>
                        <Text variant="subtitle">Estoque:</Text>
                        <Text>{product?.stock}</Text>
                    </Box>

                    <Box>
                        <Text variant="subtitle">Preço:</Text>
                        <Text>{formatToBRL(product?.price)}</Text>
                    </Box>

                    <Box>
                        <Text variant="subtitle">Categoria:</Text>
                        <Text>{product?.category}</Text>
                    </Box>

                    <Box>
                        <Text variant="subtitle">Descrição:</Text>
                        <Text>{product?.description}</Text>
                    </Box>

                </DetailsContainer>
                

                <ButtonContainer>
                    <Button buttonStyle={"primary"} flex onPress={() => navigation.navigate("EditProduct", { productId})}>
                        Editar
                    </Button>
                
                    <Button
                        buttonStyle={"outline"}
                        flex
                        onPress={() => navigation.goBack()}
                    >
                        Voltar
                    </Button>
                </ButtonContainer>

                

            </Container>
        </ScrollContainer>
    )

    
} 

