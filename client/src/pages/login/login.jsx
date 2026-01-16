const Login = () => (
  <div className="max-w-md mx-auto">
    <h1 className="text-3xl font-bold mb-8 text-center">Вход в аккаунт</h1>
    <div className="card">
      <form className="space-y-4">
        <input type="email" placeholder="Email" className="input-field" />
        <input type="password" placeholder="Пароль" className="input-field" />
        <button className="btn-primary w-full">Войти</button>
      </form>
    </div>
  </div>
);
export default Login;