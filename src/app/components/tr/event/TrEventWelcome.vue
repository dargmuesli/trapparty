<template>
  <VioLoader :api="api">
    <div class="text-center">
      <h1>
        {{
          trapPartyEvent
            ? `Willkommen zur TrapParty ${trapPartyEvent.name}!`
            : title
        }}
      </h1>
      <div v-if="trapPartyEvent">
        <p>
          {{ t('greeting') }}
        </p>
        <VioCard
          class="my-8 flex flex-col items-center lg:flex-row lg:flex-wrap"
        >
          <VioForm
            class="lg:w-8/12"
            :form="v$"
            :form-sent="isFormSent"
            :submit-name="t('save')"
            @submit.prevent="saveCode"
          >
            <h2>
              {{ t('participate') }}
            </h2>
            <p>
              {{ t('participateDescription') }}
            </p>
            <!--
              The id's suffix `-trapparty` makes browser suggest inputs just
              for this service.
            -->
            <VioFormInput
              id-label="input-participation-code-trapparty"
              :is-disabled="isCodeFromLink"
              placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
              :title="t('invitationCode')"
              type="text"
              :value="v$.invitationCode"
              @input="form.invitationCode = $event"
            >
              <template #stateInfo>
                <div v-if="isCodeFromLink">
                  {{ t('invitationCodeAutomatic') }}
                  <button class="underline" type="button" @click="codeManual">
                    {{ t('invitationCodeManual') }}
                  </button>
                </div>
              </template>
              <template #stateError>
                <VioFormInputStateError
                  :form-input="v$.invitationCode"
                  validation-property="required"
                >
                  {{ t('globalValidationRequired') }}
                </VioFormInputStateError>
                <VioFormInputStateError
                  :form-input="v$.invitationCode"
                  validation-property="formatUuid"
                >
                  {{ t('globalValidationFormatIncorrect') }}
                </VioFormInputStateError>
              </template>
            </VioFormInput>
          </VioForm>
          <div class="flex justify-center self-stretch px-8 py-8 lg:w-1/12">
            <div class="h-0 w-full border border-gray-300 lg:h-full lg:w-0" />
          </div>
          <VioForm
            class="lg:w-2/12"
            :form="v$Anonymous"
            :form-sent="isFormAnonymousSent"
            :submit-name="t('anonymous')"
            @submit.prevent="anonymous"
          >
            <h2>
              {{ t('anonymousTitle') }}
            </h2>
            <p>
              {{ t('anonymousDescription') }}
            </p>
          </VioForm>
          <p
            v-if="$slots.disclaimer"
            class="w-full text-center text-sm opacity-50"
          >
            <slot name="disclaimer" />
          </p>
        </VioCard>
      </div>
      <VioCardStateInfo v-else>
        {{ t('datalessEvent') }}
      </VioCardStateInfo>
    </div>
  </VioLoader>
</template>

<script setup lang="ts">
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import { consola } from 'consola'
import { joinURL } from 'ufo'

import { useEventByNameQuery } from '~~/gql/documents/queries/event/eventByName'
import { getEventItem } from '~~/gql/documents/fragments/eventItem'

const { eventName } = defineProps<{
  eventName: string
}>()

const route = useRoute()
const { t } = useI18n()
const store = useStore()
const router = useRouter()

// queries
const eventByNameQuery = await useEventByNameQuery({
  eventName,
})

// api data
const api = computed(() =>
  reactive({
    data: {
      ...eventByNameQuery.data.value,
    },
    ...getApiMeta([eventByNameQuery]),
  }),
)
const trapPartyEvent = computed(() =>
  getEventItem(eventByNameQuery.data.value?.eventByName),
)

// data
const form = reactive({
  invitationCode: ref(
    Array.isArray(route.query.ic) || route.query.ic === null
      ? undefined
      : route.query.ic,
  ),
})
const isFormSent = ref(false)
const isCodeFromLink = ref(!!form.invitationCode)
const formAnonymous = reactive({})
const isFormAnonymousSent = ref(false)
const title = t('title')

// methods
const codeManual = () => {
  form.invitationCode = undefined
  isCodeFromLink.value = false
}
const anonymous = async () => {
  store.participationDataSet({ role: 'watcher' })
  await navigateTo({
    path: joinURL(route.path, 'dashboard'),
  })
}
const saveCode = async () => {
  if (!form.invitationCode) return

  try {
    await isFormValid({ v$, isFormSent })
  } catch (error) {
    return
  }

  v$.value.$reset()
  store.participationDataSet({
    role: 'player',
    invitationCode: form.invitationCode,
    playerId: form.invitationCode,
  })
  await navigateTo({
    path: joinURL(route.path, 'dashboard'),
  })
}

// vuelidate
const rules = {
  invitationCode: {
    required,
    formatUuid: VERIFICATION_FORMAT_UUID,
  },
}
const rulesAnonymous = {}
const v$ = useVuelidate(rules, form)
const v$Anonymous = useVuelidate(rulesAnonymous, formAnonymous)

// lifecycle
onMounted(async () => {
  if (route.query.ic === undefined) return

  v$.value.invitationCode.$touch()

  // The invitation code signs its guest in, so it leaves the address bar and history right away.
  await router.replace({ query: {} })
})
watch(eventByNameQuery.error, (currentValue, _oldValue) => {
  if (currentValue) consola.error(currentValue)
})

// initialization
useHeadDefault({ title })
</script>

<script lang="ts">
export default {
  name: 'IndexPage',
}
</script>

<i18n lang="yaml">
de:
  anonymous: Anonym teilnehmen
  anonymousDescription: Du möchtest nur zuschauen?
  anonymousTitle: 👻
  datalessEvent: Aktuell sind keine Daten für eine kommende TrapParty vorhanden.
  greeting: 'Schön, dass du da bist! 😊 Jetzt kann es losgehen.'
  invitationCode: Teilnahmecode
  invitationCodeAutomatic: Der Teilnahmecode wurde automatisch für dich eingegeben.
  invitationCodeManual: Code selbst eingeben.
  participate: Mitmachen
  participateDescription: Die Standard-Wahl für alle eingeladenen Gäste. Volle Power ins Abenteuer! 🥳🚀
  save: Zu meiner Übersichtsseite
  title: Willkommen!
en:
  anonymous: Participate anonymously
  anonymousDescription: You just want to watch?
  anonymousTitle: 👻
  datalessEvent: Currently there are no dates available for an upcoming TrapParty.
  greeting: "Glad you're here! 😊 Now you're ready to go."
  invitationCode: Participation code
  invitationCodeAutomatic: The participation code was automatically entered for you.
  invitationCodeManual: Enter code yourself.
  participate: Participate
  participateDescription: The standard choice for all invited guests. Full power into the adventure! 🥳🚀
  save: To my dashboard
  title: Welcome!
</i18n>
