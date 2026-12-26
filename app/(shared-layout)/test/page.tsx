'use client'

import { api } from '@/convex/_generated/api';
import { useQuery } from 'convex/react';
import React from 'react'

const TestPage = () => {
  const tasks = useQuery(api.tasks.get);
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      {tasks?.map(({ _id, text }) => (
        <div key={_id}>{text}</div>
      ))}
    </main>
  );
}

export default TestPage
