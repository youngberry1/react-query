import {
   QueryClientProvider,
   QueryClient,
   useQuery,
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import axios from 'axios';

const queryClient = new QueryClient();

function Posts() {
   const { data, isLoading, isError, error } = useQuery({
      queryKey: ['posts'],
      queryFn: async () => {
         const res = await axios.get(
            'https://jsonplaceholder.typicode.com/posts'
         );
         return res.data;
      },
   });

   if (isLoading)
      return (
         <div className='flex justify-center items-center h-screen text-gray-300'>
            <p className='animate-pulse text-lg'>Loading posts...</p>
         </div>
      );

   if (isError)
      return (
         <div className='flex justify-center items-center h-screen text-red-400'>
            <p>Error: {error.message}</p>
         </div>
      );

   return (
      <div className='min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center px-4 py-10'>
         <h1 className='text-3xl md:text-4xl font-bold mb-8 text-teal-400'>
            📘 Blog Posts
         </h1>

         <ul className='w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {data.map((post) => (
               <li
                  key={post.id}
                  className='bg-gray-800 border border-gray-700 rounded-lg p-5 shadow-md hover:shadow-lg hover:border-teal-400 transition-all duration-300'
               >
                  <h2 className='text-lg font-semibold text-teal-300 mb-2'>
                     {post.title}
                  </h2>
                  <p className='text-sm text-gray-400 line-clamp-3'>
                     {post.body}
                  </p>
               </li>
            ))}
         </ul>
      </div>
   );
}

export default function App() {
   return (
      <QueryClientProvider client={queryClient}>
         <Posts />
         <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
   );
}
