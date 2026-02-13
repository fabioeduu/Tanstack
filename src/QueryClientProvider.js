import { QueryClient,QueryClientProvider as TanstackProvider } from "@tanstack/react-query";

//Cria uma instância do QueryClient(controla o cach, refetch, etc)
const queryClient = new QueryClient();

//Um componente que irá envolver toda a nossa aplicação
//Isso permite que o componente filho use o TanStack Query
export default function QueryClientProvider({children}){
    return(
        <TanstackProvider client={queryClient}>
            {children}
        </TanstackProvider>
    )
}