    import { ScanCommand } from "@aws-sdk/lib-dynamodb";
    import { docClient, TABLE_NAME } from "../../services/db.mjs";

    export const handler = async () => {
    try {
        const result = await docClient.send(
        new ScanCommand({
            TableName: TABLE_NAME,
            FilterExpression: "begins_with(PK, :pk)",
            ExpressionAttributeValues: {
            ":pk": "ROOM#",
            },
        })
        );

        return {
        statusCode: 200,
        body: JSON.stringify({
            success: true,
            rooms: result.Items || [],
        }),
        };
    } catch (error) {
        return {
        statusCode: 500,
        body: JSON.stringify({
            success: false,
            message: "error fetching rooms",
            error: error.message,
        }),
        };
    }
    };
