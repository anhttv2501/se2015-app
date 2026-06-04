import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {Container} from 'react-bootstrap';
import Header from './components/Header';
import Bai4 from './components/Bai4'
import Bai5 from './components/Bai5'
import Vidu4 from './components/Vidu4';
import ViewBai4 from './components/ViewBai4';

function App() {
  return (
    <BrowserRouter>
      <Container>
        <Header/>
        <Routes>
        <Route path='/bai4' element={<Bai4/>}/>
        <Route path='/bai5' element={<Bai5/>}/>
        <Route path='/vidu4' element={<Vidu4/>} />
        <Route path='/detail/:id' element={<ViewBai4/>}/>
        </Routes>

      </Container>
    </BrowserRouter>
  );
}

export default App;
