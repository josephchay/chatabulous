import React, { useState } from 'react';

import { users } from "@/app/data/users";
import { SectionType } from "@/app/enums/section-type";

type Props = {
  setUser: (id: number) => void;
  setSection: (section: SectionType) => void;
}

export const MainLogin = ({
  setUser,
  setSection,
}: Props) => {
  const [email, setEmail] = useState('grennerbennet@gmail.com');
  const [password, setPassword] = useState('123');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const user = users.find((user) => user.email === email && user.password === password);
    if (user) {
      setUser(user.id);
      setSection(SectionType.DIRECTS);
    }
  };

  return (
    <div>
      <h2>
        Welcome to Chatabulous
      </h2>
      <form
        onSubmit={ handleSubmit }
      >
        <div>
          <label>
            Email:
          </label>
          <input
            type="email"
            value={ email }
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>
            Password:
          </label>
          <input
            type="password"
            value={ password }
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
}
