import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Button,
} from "react-native";
import { useQuery, useMutation } from "@tanstack/react-query"; //Hook para fazer queries
import { fetchUsers, createUser } from "./api/users";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  //useQuery é o hook principal do Tanstack Query
  // queryKey: chave única para identifcar essa query
  // queryFn: função que executa a requisição

  const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  //mutation para criar um novo usuário
  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => refetch(), //refetch para atualizar a lista de usuários após criar um novo usuário
  });

  //dados de novo usuario
  const novoUser = {
    name: "Fabio Eduardo",
    userId: 4,
  };

  //Exibe um spinner enquanto os dados são carregados
  if (isLoading) {
    return <ActivityIndicator size="large" style={styles.center} />;
  }

  //Exibe uma mensagem de erro caso haja erro na requisição
  if (isError) {
    return (
      <View style={styles.center}>
        <Text>Erro ao buscar os dados: {error.message}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={data}
        ListHeaderComponent={() => (
          <Button
            title={mutation.isPending ? "Criando usuário..." : "Criar novo Usuário"}
            onPress={() => mutation.mutate(novoUser)}
            disabled = {mutation.isPending}
          />
        )}
        refreshing={isFetching} //mostra o spinner durante o refresh
        onRefresh={refetch} //chamar automaticamente  o refetch ao puxar para baixo
        renderItem={({ item }) => (
          <View>
            <Text style={styles.name}>{item.name}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  name: {
    fontWeight: "bold",
    fontSize: 20,
  },
});
