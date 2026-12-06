import ReactDOm from 'react-dom/client'
import App from './App'
import AboutBage from './About/AboutBage'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router-dom'
import DownloadPage from './Download/DownloadPage'
import ProdactPage from './Porduct/ProdactPage'
import DetalisPage from './Details/DetalisPage'
import { ApiData } from './Data/ApiData'
import CartPage from './Cart/CartPage'

const root = ReactDOm.createRoot(document.getElementById("root"))

const ahmed = createBrowserRouter(
    [
        {
            path: '/',
            element: <App />
        },
        {
            path: 'about',
            element: <AboutBage />
        },
        {
            path: 'download',
            element: <DownloadPage />
        },
        {
            path: 'product',
            element: <ProdactPage />
        },
        {
            path: 'details/:id',
            element: <DetalisPage />
        },
        {
            path: 'cart',
            element: <CartPage />
        },
    ]
)


root.render(
    <ApiData>
        <RouterProvider router={ahmed} />
    </ApiData>
)