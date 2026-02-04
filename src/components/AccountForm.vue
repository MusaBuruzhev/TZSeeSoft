<template>
  <div class="account-form">
    <div class="header">
      <h1>Учетные записи</h1>
      <el-button class="add-btn" @click="addAccount" :icon="Plus"></el-button>
    </div>

    <div class="accounts-list">
      <AccountCard
        v-for="account in accounts"
        :key="account.id"
        :account="account"
        :delete-icon-src="'/src/assets/delete.png'"
        @update="updateAccount"
        @delete="removeAccount(account.id)"
      />
    </div>

    <div class="info">
      <el-text type="info">
        Всего записей: {{ accounts.length }}
      </el-text>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAccountsStore } from '@/stores/accounts'
import AccountCard from './AccountCard.vue'
import { Plus } from '@element-plus/icons-vue'

const store = useAccountsStore()
const { accounts } = storeToRefs(store)
const { addAccount, updateAccount, removeAccount } = store
</script>

<style scoped>
.account-form {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
}

.header {
  display: flex;
  align-items: center;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 16px;
}

h1 {
  margin: 0;
  color: #303133;
  font-size: 24px;
}

.accounts-list {
  margin-bottom: 24px;
}

.add-btn {
  background-color: white;
  border: 1px solid #d9d9d9;
  color: #909399;
}

.add-btn:hover {
  background-color: #f5f7fa;
  border-color: #c0c4cc;
  color: #606266;
}

.info {
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;
  text-align: center;
}



</style>
