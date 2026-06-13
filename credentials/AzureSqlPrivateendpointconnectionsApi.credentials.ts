import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSqlPrivateendpointconnectionsApi implements ICredentialType {
        name = 'N8nDevAzureSqlPrivateendpointconnectionsApi';

        displayName = 'Azure SQL Privateendpointconnections API';

        icon: Icon = { light: 'file:../nodes/AzureSqlPrivateendpointconnections/azure-sql-privateendpointconnections.png', dark: 'file:../nodes/AzureSqlPrivateendpointconnections/azure-sql-privateendpointconnections.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure SQL Privateendpointconnections API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
