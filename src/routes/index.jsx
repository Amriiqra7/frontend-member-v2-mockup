import { createBrowserRouter } from 'react-router-dom';
import Login from '../pages/Login/Login';
import Home from '../pages/Home/Home';
import Profile from '../pages/Profile/Profile';
import EditProfile from '../pages/EditProfile/EditProfile';
import Bahasa from '../pages/Bahasa/Bahasa';
import AturMenuCepat from '../pages/AturMenuCepat/AturMenuCepat';
import Tema from '../pages/Tema/Tema';
import Balance from '../pages/Balance/Balance';
import IsiSaldo from '../pages/IsiSaldo/IsiSaldo';
import VirtualAccount from '../pages/VirtualAccount/VirtualAccount';
import TransferBank from '../pages/TransferBank/TransferBank';
import TransferMember from '../pages/TransferMember/TransferMember';
import TransferIsiSaldo from '../pages/TransferIsiSaldo/TransferIsiSaldo';
import Ringkasan from '../pages/Ringkasan/Ringkasan';
import MasukkanPIN from '../pages/MasukkanPIN/MasukkanPIN';
import Berhasil from '../pages/Berhasil/Berhasil';
import PenerimaBaru from '../pages/PenerimaBaru/PenerimaBaru';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/profile',
    element: <Profile />,
  },
  {
    path: '/profile/edit',
    element: <EditProfile />,
  },
  {
    path: '/profile/bahasa',
    element: <Bahasa />,
  },
  {
    path: '/profile/atur-menu-cepat',
    element: <AturMenuCepat />,
  },
  {
    path: '/profile/tema',
    element: <Tema />,
  },
  {
    path: '/balance',
    element: <Balance />,
  },
  {
    path: '/isi-saldo',
    element: <IsiSaldo />,
  },
  {
    path: '/virtual-account',
    element: <VirtualAccount />,
  },
  {
    path: '/transfer-bank',
    element: <TransferBank />,
  },
  {
    path: '/transfer-member',
    element: <TransferMember />,
  },
  {
    path: '/transfer-isi-saldo',
    element: <TransferIsiSaldo />,
  },
  {
    path: '/ringkasan',
    element: <Ringkasan />,
  },
  {
    path: '/masukkan-pin',
    element: <MasukkanPIN />,
  },
  {
    path: '/berhasil',
    element: <Berhasil />,
  },
  {
    path: '/penerima-baru',
    element: <PenerimaBaru />,
  },
]);

export default router;
