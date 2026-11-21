import { createContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({  }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

};
