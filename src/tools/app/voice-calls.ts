import type { ApiClient } from '@instantkom/api-client';

/**
 * Voice Call Tools
 * Read access to calls answered by the AI phone assistant
 */

export async function listVoiceCalls(apiClient: ApiClient, args: any): Promise<any> {
  const params = new URLSearchParams();
  if (args.page) params.append('page', args.page.toString());
  if (args.limit) params.append('limit', args.limit.toString());
  if (args.contactId) params.append('contactId', args.contactId.toString());
  if (args.outcome) params.append('outcome', args.outcome);

  const query = params.toString() ? `?${params.toString()}` : '';
  const response = await apiClient.get(`/v1/voice-calls${query}`);

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(response, null, 2),
      },
    ],
  };
}

export async function getVoiceAssistant(apiClient: ApiClient): Promise<any> {
  const response = await apiClient.get('/v1/voice-calls/assistant');

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(response, null, 2),
      },
    ],
  };
}

export async function getVoiceCall(apiClient: ApiClient, args: { id: number }): Promise<any> {
  const response = await apiClient.get(`/v1/voice-calls/${args.id}`);

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(response, null, 2),
      },
    ],
  };
}

export async function getVoiceCallTranscript(apiClient: ApiClient, args: { id: number }): Promise<any> {
  const response = await apiClient.get(`/v1/voice-calls/${args.id}/transcript`);

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(response, null, 2),
      },
    ],
  };
}

const OUTCOMES = ['completed', 'forwarded', 'no_consent', 'limit', 'failed'];

const callId = {
  type: 'object',
  properties: {
    id: {
      type: 'number',
      description: 'Call ID',
    },
  },
  required: ['id'],
};

export const voiceCallTools = [
  {
    name: 'get_voice_assistant',
    description:
      'Get the setup of the AI phone assistant, the number calls are redirected to, and whether it takes calls. Needs an API key of the main account.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'list_voice_calls',
    description:
      'List phone calls answered by the AI phone assistant, newest first. The summary of a call is written by an AI and may contain mistakes.',
    inputSchema: {
      type: 'object',
      properties: {
        page: {
          type: 'number',
          description: 'Page number (default: 1)',
        },
        limit: {
          type: 'number',
          description: 'Items per page (default: 20)',
        },
        contactId: {
          type: 'number',
          description: 'Only calls of this contact',
        },
        outcome: {
          type: 'string',
          enum: OUTCOMES,
          description: 'Only calls that ended this way',
        },
      },
    },
  },
  {
    name: 'get_voice_call',
    description: 'Get one phone call by ID, with its AI-generated summary',
    inputSchema: callId,
  },
  {
    name: 'get_voice_call_transcript',
    description:
      'Get what was said in a phone call. Empty if the caller did not agree to a transcript or if it was erased.',
    inputSchema: callId,
  },
];
