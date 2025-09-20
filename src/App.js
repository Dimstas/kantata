// import './styles/common.css'
import Assortment from "./components/assortment/Assortment";
import Facts from "./components/facts/Facts";
import Features from "./components/features/Features";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Main from "./components/main/Main";
import Manufacturing from "./components/manufacturing/Manufacturing";
import OrderForm from "./components/order-form/OrderForm";
import ProductCompos from "./components/product-compos/ProductCompos";

function App() {
  return (
    <div className="App">
     <Header />
     <Main />
     <ProductCompos />
     <Features />
     <Manufacturing />
     <Facts />
     <Assortment />
     <OrderForm />
     <Footer />
    </div>
  );
}

export default App;
