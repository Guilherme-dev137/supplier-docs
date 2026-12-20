"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRequiredDocumentTypes = getRequiredDocumentTypes;
exports.getDocumentStatus = getDocumentStatus;
exports.getOrderStatus = getOrderStatus;
const SOUTH_AMERICAN_COUNTRIES = new Set([
    'AR',
    'BO',
    'BR',
    'CL',
    'CO',
    'EC',
    'GY',
    'PY',
    'PE',
    'SR',
    'UY',
    'VE',
]);
function getRequiredDocumentTypes(modal, countryCode) {
    const required = [
        'INVOICE',
        'PACKING_LIST',
    ];
    if (modal === 'MARITIME') {
        required.push('BL');
    }
    if (modal === 'AIR') {
        required.push('AWB');
    }
    const normalizedCountry = countryCode.trim().toUpperCase();
    if (SOUTH_AMERICAN_COUNTRIES.has(normalizedCountry)) {
        required.push('CO');
    }
    return required;
}
function getDocumentStatus(versions) {
    let latest;
    for (const version of versions) {
        if (!latest || version.version > latest.version) {
            latest = version;
        }
    }
    return latest?.status ?? 'PENDING';
}
function getOrderStatus(modal, countryCode, documents) {
    const requiredTypes = getRequiredDocumentTypes(modal, countryCode);
    const documentsByType = new Map(documents.map((document) => [
        document.typeCode,
        document,
    ]));
    const statuses = requiredTypes.map((typeCode) => {
        const document = documentsByType.get(typeCode);
        return getDocumentStatus(document?.versions ?? []);
    });
    if (statuses.includes('REJECTED')) {
        return 'REJECTED';
    }
    if (statuses.includes('PENDING')) {
        return 'PENDING';
    }
    if (statuses.includes('UNDER_REVIEW')) {
        return 'UNDER_REVIEW';
    }
    return 'APPROVED';
}
//# sourceMappingURL=order.rules.js.map