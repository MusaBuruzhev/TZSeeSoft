<template>
  <div class="account-card">
    <div class="form-field">
      <label>Метка <span class="optional">(необязательно)</span></label>
      <el-input
        v-model="localAccount.label"
        @blur="handleBlur"
        placeholder="метка1; метка2"
        :maxlength="50"
        :class="{ 'error-border': showLabelError }"
      />
      <div class="hint">Вводите метки через знак ;</div>
      <div v-if="showLabelError" class="error">Максимум 50 символов</div>
    </div>

    <div class="form-field">
      <label>Тип записи *</label>
      <el-select
        v-model="localAccount.type"
        @change="handleTypeChange"
        placeholder="Выберите тип"
        style="width: 100%"
      >
        <el-option label="LDAP" value="LDAP" />
        <el-option label="Локальная" value="local" />
      </el-select>
    </div>

    <div class="form-field" :style="{ flexGrow: localAccount.type === 'LDAP' ? 1 : 0 }">
      <label>Логин *</label>
      <el-input
        v-model="localAccount.login"
        @blur="handleBlur"
        :maxlength="100"
        :rows="localAccount.type === 'LDAP' ? 3 : 1"
        :class="{ 'error-border': showLoginError }"
      />
      <div v-if="showLoginError" class="error">Обязательное поле</div>
    </div>

    <div class="form-field" v-if="localAccount.type === 'local'">
      <label>Пароль *</label>
      <el-input
        v-model="localAccount.password"
        @blur="handleBlur"
        type="password"
        :maxlength="100"
        :class="{ 'error-border': showPasswordError }"
      />
      <div v-if="showPasswordError" class="error">Обязательное поле</div>
    </div>

    <el-button
      class="delete-btn"
      circle
      @click="$emit('delete')"
    >
      <img v-if="deleteIconSrc" :src="deleteIconSrc" alt="delete" class="delete-icon" />
      <span v-else>×</span>
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Account } from '@/stores/accounts'

const props = defineProps<{
  account: Account
  deleteIconSrc?: string
}>()

const emit = defineEmits<{
  update: [id: number, data: Partial<Account>]
  delete: []
}>()

const localAccount = ref({ ...props.account })

const showLoginError = ref(false)
const showPasswordError = ref(false)
const showLabelError = ref(false)

const validate = () => {
  showLoginError.value = !localAccount.value.login.trim()
  
  if (localAccount.value.type === 'local') {
    showPasswordError.value = !localAccount.value.password
  } else {
    showPasswordError.value = false
  }
  
  showLabelError.value = localAccount.value.label.length > 50
  
  return !showLoginError.value && !showPasswordError.value && !showLabelError.value
}

const handleBlur = () => {
  if (validate()) {
    const updates: Partial<Account> = { ...localAccount.value }
    if (localAccount.value.type === 'LDAP') {
      updates.password = null
    }
    emit('update', localAccount.value.id, updates)
  }
}

const handleTypeChange = () => {
  if (localAccount.value.type === 'LDAP') {
    localAccount.value.password = null
  }
  handleBlur()
}

watch(() => props.account, (newAccount) => {
  localAccount.value = { ...newAccount }
}, { deep: true })
</script>

<style scoped>
.account-card {
    border-radius: 8px;
    padding: 16px;
    position: relative;
    display: flex;
    flex-direction: row;
    min-height: 180px;
        justify-content: space-between;
}

.form-field {
  margin-bottom: 20px;
}

.form-field label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #606266;
}

.optional {
  color: #909399;
  font-size: 0.9em;
  font-weight: normal;
}

.hint {
  font-size: 0.8em;
  color: #909399;
  margin-top: 4px;
}

.error {
  color: #f56c6c;
  font-size: 0.8em;
  margin-top: 4px;
}

.error-border :deep(.el-input__wrapper) {
  box-shadow: 0 0 0 1px #f56c6c inset !important;
}

.delete-btn {
  position: absolute;
    top: 47px;
    right: -23px;
  width: 46px;
  height: 32px;
  font-size: 18px;
  padding: 0;
  min-width: auto;
  background: transparent;
  border: none;
}

.delete-icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
}
</style>
