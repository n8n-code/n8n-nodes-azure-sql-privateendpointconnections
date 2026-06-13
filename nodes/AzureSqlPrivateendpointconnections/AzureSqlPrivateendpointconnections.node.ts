import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlPrivateendpointconnections implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Privateendpointconnections',
                name: 'N8nDevAzureSqlPrivateendpointconnections',
                icon: { light: 'file:./azure-sql-privateendpointconnections.png', dark: 'file:./azure-sql-privateendpointconnections.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure SQL Database REST API manages database services.',
                defaults: { name: 'Azure SQL Privateendpointconnections' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlPrivateendpointconnectionsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
