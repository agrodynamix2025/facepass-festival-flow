import { createContext, useContext, useState, type ReactNode } from 'react';
import { balanceAfterPayment, demoParticipants, gateError, paymentError, type Entry, type Method, type Participant, type Transaction } from './simulation';

type Store = {
  participants: Participant[]; transactions: Transaction[]; entries: Entry[]; registered: boolean;
  update: (id: string, patch: Partial<Participant>) => void;
  register: (name: string, email: string, ticket: string) => void;
  pay: (id: string, method: Method, amount: number) => string | null;
  access: (id: string, method: Method, direction: 'in' | 'out', uncertain: boolean) => string | null;
  useDemo: () => void;
};
const Context = createContext<Store | null>(null);
const time = () => new Date().toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });
export function FacePassProvider({ children }: { children: ReactNode }) {
  const [participants, setParticipants] = useState<Participant[]>(demoParticipants.map(p => ({ ...p })));
  const [registered, setRegistered] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 'tx3', participantId: 'ana', merchant: 'Bar Central', amount: 15, time: '21:14', method: 'face' },
    { id: 'tx2', participantId: 'ana', merchant: 'Stand 3', amount: 8, time: '19:40', method: 'nfc' },
    { id: 'tx1', participantId: 'ana', merchant: 'Magazin Merch', amount: 60, time: '17:05', method: 'nfc' },
  ]);
  const [entries, setEntries] = useState<Entry[]>([
    { id: 'e2', participantId: 'ana', gate: 'Poarta A', time: '18:40', direction: 'out', method: 'face' },
    { id: 'e1', participantId: 'ana', gate: 'Poarta A', time: '16:25', direction: 'in', method: 'qr' },
  ]);
  const update = (id: string, patch: Partial<Participant>) => setParticipants(previous => previous.map(p => p.id === id ? { ...p, ...patch } : p));
  const register = (name: string, email: string, ticket: string) => {
    update('ana', { name, email, ticket, consent: false, enrolled: false });
    setRegistered(true);
  };
  const pay = (id: string, method: Method, amount: number) => {
    const participant = participants.find(p => p.id === id);
    if (!participant) return 'Participant negăsit.';
    const error = paymentError(participant, method, amount, true);
    if (error) return error;
    update(id, { balance: balanceAfterPayment(participant, method, amount, true) });
    setTransactions(previous => [{ id: `TX-${Date.now()}`, participantId: id, merchant: 'Bar Central', amount, time: time(), method }, ...previous]);
    return null;
  };
  const access = (id: string, method: Method, direction: 'in' | 'out', uncertain: boolean) => {
    const participant = participants.find(p => p.id === id);
    if (!participant) return 'Participant negăsit.';
    const error = gateError(participant, method, direction, uncertain);
    if (error) return error;
    update(id, { inside: direction === 'in' });
    setEntries(previous => [{ id: `EN-${Date.now()}`, participantId: id, gate: 'Poarta A', time: time(), direction, method }, ...previous]);
    return null;
  };
  return <Context.Provider value={{ participants, transactions, entries, registered, update, register, pay, access, useDemo: () => setRegistered(true) }}>{children}</Context.Provider>;
}
export function useFacePass() {
  const context = useContext(Context);
  if (!context) throw new Error('FacePassProvider is required.');
  return context;
}
