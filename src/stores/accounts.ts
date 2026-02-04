import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface AccountLabel {
  text: string
}

export interface Account {
  id: number
  label: string
  type: 'LDAP' | 'local'
  login: string
  password: string | null
}

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([])
  let nextId = ref(1)

  const addAccount = () => {
    const newAccount: Account = {
      id: nextId.value++,
      label: '',
      type: 'LDAP',
      login: '',
      password: null
    }
    accounts.value.push(newAccount)
  }

  const updateAccount = (id: number, updates: Partial<Account>) => {
    const index = accounts.value.findIndex(acc => acc.id === id)
    if (index !== -1) {
      accounts.value[index] = { ...accounts.value[index], ...updates }
    }
  }

  const removeAccount = (id: number) => {
    accounts.value = accounts.value.filter(acc => acc.id !== id)
  }

  return {
    accounts,
    addAccount,
    updateAccount,
    removeAccount
  }
}, {
  persist: true
})