import React, {Suspense} from 'react';
import { Home1 } from '../components';
import { Home2, Home3 } from '../components';

// const Home2 = React.lazy(() => import('../components/index').then(m=>({ default: m.Home2 })));
// const Home3 = React.lazy(() => import('../components/index').then(m=>({ default: m.Home3 })));

function Home() {
    return (
        <div>
            <Home1 />
                {/* <Home2 />
                <Home3 /> */}
          
            <Suspense fallback={<div>Loading...</div>}>
                <Home2 />
                <Home3 />
            </Suspense>
        </div>
      );
}

export default Home;