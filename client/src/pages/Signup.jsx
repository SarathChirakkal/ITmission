import { useState } from 'react';

function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Name required';
    if (!form.email.includes('@')) errs.email = 'Invalid email';
    if (!/^\d{10}$/.test(form.mobile)) errs.mobile = 'Mobile must be 10 digits';
    if (form.password.length < 8) errs.password = 'Min 8 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!validate()) return;

    try {
      const res = await fetch('http://localhost:5000/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      setMessage(data.success ? 'Signup successful!' : data.message || 'Signup failed');
      if (data.success) {
        setForm({ name: '', email: '', mobile: '', password: '', confirmPassword: '' });
        setErrors({});
      }
    } catch {
      setMessage('Server error. Try again later.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center text-blue-700">Citizen Signup</h2>

        {['name', 'email', 'mobile', 'password', 'confirmPassword'].map((field) => (
          <div key={field}>
            <label className="block text-sm font-medium capitalize mb-1">
              {field === 'confirmPassword' ? 'Confirm Password' : field}
            </label>
            <input
              type={field.includes('password') ? 'password' : 'text'}
              name={field}
              value={form[field]}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${
                errors[field] ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
          </div>
        ))}

        {message && <p className="text-center text-blue-600 font-medium">{message}</p>}

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default Signup;
