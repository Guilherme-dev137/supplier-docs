export declare const UserRole: {
    readonly SUPPLIER: "SUPPLIER";
    readonly APPROVER: "APPROVER";
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export declare const TransportMode: {
    readonly MARITIME: "MARITIME";
    readonly AIR: "AIR";
    readonly ROAD: "ROAD";
};
export type TransportMode = (typeof TransportMode)[keyof typeof TransportMode];
export declare const DocumentTypeCode: {
    readonly INVOICE: "INVOICE";
    readonly PACKING_LIST: "PACKING_LIST";
    readonly BL: "BL";
    readonly AWB: "AWB";
    readonly CO: "CO";
};
export type DocumentTypeCode = (typeof DocumentTypeCode)[keyof typeof DocumentTypeCode];
export declare const DocumentStatus: {
    readonly UNDER_REVIEW: "UNDER_REVIEW";
    readonly APPROVED: "APPROVED";
    readonly REJECTED: "REJECTED";
};
export type DocumentStatus = (typeof DocumentStatus)[keyof typeof DocumentStatus];
