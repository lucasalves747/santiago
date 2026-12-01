import { Route, Router, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import SiteLayout from "./components/site/SiteLayout";
import { ThemeProvider } from "./contexts/ThemeContext";
import Admin from "./pages/Admin";
import Calculadora from "./pages/Calculadora";
import Comunidade from "./pages/Comunidade";
import Desafio from "./pages/Desafio";
import Diagnostico from "./pages/Diagnostico";
import Ebook from "./pages/Ebook";
import Home from "./pages/Home";
import Manifesto from "./pages/Manifesto";
import NotFound from "./pages/NotFound";
import Obrigado from "./pages/Obrigado";
import Sobre from "./pages/Sobre";

function Pages() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/manifesto" component={Manifesto} />
      <Route path="/sobre" component={Sobre} />
      <Route path="/comunidade" component={Comunidade} />
      <Route path="/desafio" component={Desafio} />
      <Route path="/diagnostico" component={Diagnostico} />
      <Route path="/calculadora" component={Calculadora} />
      <Route path="/ebook" component={Ebook} />
      <Route path="/obrigado" component={Obrigado} />
      <Route path="/admin" component={Admin} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <Router base={import.meta.env.BASE_URL.slice(0, -1)}>
          <SiteLayout>
            <Pages />
          </SiteLayout>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
