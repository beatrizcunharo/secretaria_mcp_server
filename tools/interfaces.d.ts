import type { ZodRawShape } from "zod";
export interface Event {
    title: string;
    time: string;
    attendees: string[];
}
export interface Calendar {
    [key: string]: Event[];
}
export interface Tool {
    function: (args: any) => any;
    declaration: {
        name: string;
        description: string;
        parameters?: ZodRawShape;
    };
}
export interface Email {
    sender: string;
    message: string;
}
//# sourceMappingURL=interfaces.d.ts.map