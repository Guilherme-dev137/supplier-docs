import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DocumentVersionModel = runtime.Types.Result.DefaultSelection<Prisma.$DocumentVersionPayload>;
export type AggregateDocumentVersion = {
    _count: DocumentVersionCountAggregateOutputType | null;
    _avg: DocumentVersionAvgAggregateOutputType | null;
    _sum: DocumentVersionSumAggregateOutputType | null;
    _min: DocumentVersionMinAggregateOutputType | null;
    _max: DocumentVersionMaxAggregateOutputType | null;
};
export type DocumentVersionAvgAggregateOutputType = {
    id: number | null;
    documentId: number | null;
    version: number | null;
    fileSizeBytes: number | null;
    uploadedById: number | null;
    reviewedById: number | null;
};
export type DocumentVersionSumAggregateOutputType = {
    id: number | null;
    documentId: number | null;
    version: number | null;
    fileSizeBytes: number | null;
    uploadedById: number | null;
    reviewedById: number | null;
};
export type DocumentVersionMinAggregateOutputType = {
    id: number | null;
    documentId: number | null;
    version: number | null;
    originalName: string | null;
    storageKey: string | null;
    mimeType: string | null;
    fileSizeBytes: number | null;
    status: $Enums.DocumentStatus | null;
    rejectionReason: string | null;
    uploadedById: number | null;
    uploadedAt: Date | null;
    reviewedById: number | null;
    reviewedAt: Date | null;
};
export type DocumentVersionMaxAggregateOutputType = {
    id: number | null;
    documentId: number | null;
    version: number | null;
    originalName: string | null;
    storageKey: string | null;
    mimeType: string | null;
    fileSizeBytes: number | null;
    status: $Enums.DocumentStatus | null;
    rejectionReason: string | null;
    uploadedById: number | null;
    uploadedAt: Date | null;
    reviewedById: number | null;
    reviewedAt: Date | null;
};
export type DocumentVersionCountAggregateOutputType = {
    id: number;
    documentId: number;
    version: number;
    originalName: number;
    storageKey: number;
    mimeType: number;
    fileSizeBytes: number;
    status: number;
    rejectionReason: number;
    uploadedById: number;
    uploadedAt: number;
    reviewedById: number;
    reviewedAt: number;
    _all: number;
};
export type DocumentVersionAvgAggregateInputType = {
    id?: true;
    documentId?: true;
    version?: true;
    fileSizeBytes?: true;
    uploadedById?: true;
    reviewedById?: true;
};
export type DocumentVersionSumAggregateInputType = {
    id?: true;
    documentId?: true;
    version?: true;
    fileSizeBytes?: true;
    uploadedById?: true;
    reviewedById?: true;
};
export type DocumentVersionMinAggregateInputType = {
    id?: true;
    documentId?: true;
    version?: true;
    originalName?: true;
    storageKey?: true;
    mimeType?: true;
    fileSizeBytes?: true;
    status?: true;
    rejectionReason?: true;
    uploadedById?: true;
    uploadedAt?: true;
    reviewedById?: true;
    reviewedAt?: true;
};
export type DocumentVersionMaxAggregateInputType = {
    id?: true;
    documentId?: true;
    version?: true;
    originalName?: true;
    storageKey?: true;
    mimeType?: true;
    fileSizeBytes?: true;
    status?: true;
    rejectionReason?: true;
    uploadedById?: true;
    uploadedAt?: true;
    reviewedById?: true;
    reviewedAt?: true;
};
export type DocumentVersionCountAggregateInputType = {
    id?: true;
    documentId?: true;
    version?: true;
    originalName?: true;
    storageKey?: true;
    mimeType?: true;
    fileSizeBytes?: true;
    status?: true;
    rejectionReason?: true;
    uploadedById?: true;
    uploadedAt?: true;
    reviewedById?: true;
    reviewedAt?: true;
    _all?: true;
};
export type DocumentVersionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentVersionWhereInput;
    orderBy?: Prisma.DocumentVersionOrderByWithRelationInput | Prisma.DocumentVersionOrderByWithRelationInput[];
    cursor?: Prisma.DocumentVersionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DocumentVersionCountAggregateInputType;
    _avg?: DocumentVersionAvgAggregateInputType;
    _sum?: DocumentVersionSumAggregateInputType;
    _min?: DocumentVersionMinAggregateInputType;
    _max?: DocumentVersionMaxAggregateInputType;
};
export type GetDocumentVersionAggregateType<T extends DocumentVersionAggregateArgs> = {
    [P in keyof T & keyof AggregateDocumentVersion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDocumentVersion[P]> : Prisma.GetScalarType<T[P], AggregateDocumentVersion[P]>;
};
export type DocumentVersionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentVersionWhereInput;
    orderBy?: Prisma.DocumentVersionOrderByWithAggregationInput | Prisma.DocumentVersionOrderByWithAggregationInput[];
    by: Prisma.DocumentVersionScalarFieldEnum[] | Prisma.DocumentVersionScalarFieldEnum;
    having?: Prisma.DocumentVersionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DocumentVersionCountAggregateInputType | true;
    _avg?: DocumentVersionAvgAggregateInputType;
    _sum?: DocumentVersionSumAggregateInputType;
    _min?: DocumentVersionMinAggregateInputType;
    _max?: DocumentVersionMaxAggregateInputType;
};
export type DocumentVersionGroupByOutputType = {
    id: number;
    documentId: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status: $Enums.DocumentStatus;
    rejectionReason: string | null;
    uploadedById: number;
    uploadedAt: Date;
    reviewedById: number | null;
    reviewedAt: Date | null;
    _count: DocumentVersionCountAggregateOutputType | null;
    _avg: DocumentVersionAvgAggregateOutputType | null;
    _sum: DocumentVersionSumAggregateOutputType | null;
    _min: DocumentVersionMinAggregateOutputType | null;
    _max: DocumentVersionMaxAggregateOutputType | null;
};
export type GetDocumentVersionGroupByPayload<T extends DocumentVersionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DocumentVersionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DocumentVersionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DocumentVersionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DocumentVersionGroupByOutputType[P]>;
}>>;
export type DocumentVersionWhereInput = {
    AND?: Prisma.DocumentVersionWhereInput | Prisma.DocumentVersionWhereInput[];
    OR?: Prisma.DocumentVersionWhereInput[];
    NOT?: Prisma.DocumentVersionWhereInput | Prisma.DocumentVersionWhereInput[];
    id?: Prisma.IntFilter<"DocumentVersion"> | number;
    documentId?: Prisma.IntFilter<"DocumentVersion"> | number;
    version?: Prisma.IntFilter<"DocumentVersion"> | number;
    originalName?: Prisma.StringFilter<"DocumentVersion"> | string;
    storageKey?: Prisma.StringFilter<"DocumentVersion"> | string;
    mimeType?: Prisma.StringFilter<"DocumentVersion"> | string;
    fileSizeBytes?: Prisma.IntFilter<"DocumentVersion"> | number;
    status?: Prisma.EnumDocumentStatusFilter<"DocumentVersion"> | $Enums.DocumentStatus;
    rejectionReason?: Prisma.StringNullableFilter<"DocumentVersion"> | string | null;
    uploadedById?: Prisma.IntFilter<"DocumentVersion"> | number;
    uploadedAt?: Prisma.DateTimeFilter<"DocumentVersion"> | Date | string;
    reviewedById?: Prisma.IntNullableFilter<"DocumentVersion"> | number | null;
    reviewedAt?: Prisma.DateTimeNullableFilter<"DocumentVersion"> | Date | string | null;
    document?: Prisma.XOR<Prisma.DocumentScalarRelationFilter, Prisma.DocumentWhereInput>;
    uploadedBy?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    reviewedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type DocumentVersionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    fileSizeBytes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rejectionReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    reviewedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    document?: Prisma.DocumentOrderByWithRelationInput;
    uploadedBy?: Prisma.UserOrderByWithRelationInput;
    reviewedBy?: Prisma.UserOrderByWithRelationInput;
};
export type DocumentVersionWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    storageKey?: string;
    documentId_version?: Prisma.DocumentVersionDocumentIdVersionCompoundUniqueInput;
    AND?: Prisma.DocumentVersionWhereInput | Prisma.DocumentVersionWhereInput[];
    OR?: Prisma.DocumentVersionWhereInput[];
    NOT?: Prisma.DocumentVersionWhereInput | Prisma.DocumentVersionWhereInput[];
    documentId?: Prisma.IntFilter<"DocumentVersion"> | number;
    version?: Prisma.IntFilter<"DocumentVersion"> | number;
    originalName?: Prisma.StringFilter<"DocumentVersion"> | string;
    mimeType?: Prisma.StringFilter<"DocumentVersion"> | string;
    fileSizeBytes?: Prisma.IntFilter<"DocumentVersion"> | number;
    status?: Prisma.EnumDocumentStatusFilter<"DocumentVersion"> | $Enums.DocumentStatus;
    rejectionReason?: Prisma.StringNullableFilter<"DocumentVersion"> | string | null;
    uploadedById?: Prisma.IntFilter<"DocumentVersion"> | number;
    uploadedAt?: Prisma.DateTimeFilter<"DocumentVersion"> | Date | string;
    reviewedById?: Prisma.IntNullableFilter<"DocumentVersion"> | number | null;
    reviewedAt?: Prisma.DateTimeNullableFilter<"DocumentVersion"> | Date | string | null;
    document?: Prisma.XOR<Prisma.DocumentScalarRelationFilter, Prisma.DocumentWhereInput>;
    uploadedBy?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    reviewedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "storageKey" | "documentId_version">;
export type DocumentVersionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    fileSizeBytes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rejectionReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    reviewedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DocumentVersionCountOrderByAggregateInput;
    _avg?: Prisma.DocumentVersionAvgOrderByAggregateInput;
    _max?: Prisma.DocumentVersionMaxOrderByAggregateInput;
    _min?: Prisma.DocumentVersionMinOrderByAggregateInput;
    _sum?: Prisma.DocumentVersionSumOrderByAggregateInput;
};
export type DocumentVersionScalarWhereWithAggregatesInput = {
    AND?: Prisma.DocumentVersionScalarWhereWithAggregatesInput | Prisma.DocumentVersionScalarWhereWithAggregatesInput[];
    OR?: Prisma.DocumentVersionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DocumentVersionScalarWhereWithAggregatesInput | Prisma.DocumentVersionScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"DocumentVersion"> | number;
    documentId?: Prisma.IntWithAggregatesFilter<"DocumentVersion"> | number;
    version?: Prisma.IntWithAggregatesFilter<"DocumentVersion"> | number;
    originalName?: Prisma.StringWithAggregatesFilter<"DocumentVersion"> | string;
    storageKey?: Prisma.StringWithAggregatesFilter<"DocumentVersion"> | string;
    mimeType?: Prisma.StringWithAggregatesFilter<"DocumentVersion"> | string;
    fileSizeBytes?: Prisma.IntWithAggregatesFilter<"DocumentVersion"> | number;
    status?: Prisma.EnumDocumentStatusWithAggregatesFilter<"DocumentVersion"> | $Enums.DocumentStatus;
    rejectionReason?: Prisma.StringNullableWithAggregatesFilter<"DocumentVersion"> | string | null;
    uploadedById?: Prisma.IntWithAggregatesFilter<"DocumentVersion"> | number;
    uploadedAt?: Prisma.DateTimeWithAggregatesFilter<"DocumentVersion"> | Date | string;
    reviewedById?: Prisma.IntNullableWithAggregatesFilter<"DocumentVersion"> | number | null;
    reviewedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"DocumentVersion"> | Date | string | null;
};
export type DocumentVersionCreateInput = {
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedAt?: Date | string;
    reviewedAt?: Date | string | null;
    document: Prisma.DocumentCreateNestedOneWithoutVersionsInput;
    uploadedBy: Prisma.UserCreateNestedOneWithoutUploadedVersionsInput;
    reviewedBy?: Prisma.UserCreateNestedOneWithoutReviewedVersionsInput;
};
export type DocumentVersionUncheckedCreateInput = {
    id?: number;
    documentId: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedById: number;
    uploadedAt?: Date | string;
    reviewedById?: number | null;
    reviewedAt?: Date | string | null;
};
export type DocumentVersionUpdateInput = {
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    document?: Prisma.DocumentUpdateOneRequiredWithoutVersionsNestedInput;
    uploadedBy?: Prisma.UserUpdateOneRequiredWithoutUploadedVersionsNestedInput;
    reviewedBy?: Prisma.UserUpdateOneWithoutReviewedVersionsNestedInput;
};
export type DocumentVersionUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    documentId?: Prisma.IntFieldUpdateOperationsInput | number;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.IntFieldUpdateOperationsInput | number;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionCreateManyInput = {
    id?: number;
    documentId: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedById: number;
    uploadedAt?: Date | string;
    reviewedById?: number | null;
    reviewedAt?: Date | string | null;
};
export type DocumentVersionUpdateManyMutationInput = {
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    documentId?: Prisma.IntFieldUpdateOperationsInput | number;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.IntFieldUpdateOperationsInput | number;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionListRelationFilter = {
    every?: Prisma.DocumentVersionWhereInput;
    some?: Prisma.DocumentVersionWhereInput;
    none?: Prisma.DocumentVersionWhereInput;
};
export type DocumentVersionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DocumentVersionDocumentIdVersionCompoundUniqueInput = {
    documentId: number;
    version: number;
};
export type DocumentVersionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    fileSizeBytes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rejectionReason?: Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    reviewedById?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
};
export type DocumentVersionAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    fileSizeBytes?: Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    reviewedById?: Prisma.SortOrder;
};
export type DocumentVersionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    fileSizeBytes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rejectionReason?: Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    reviewedById?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
};
export type DocumentVersionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    fileSizeBytes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rejectionReason?: Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    reviewedById?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
};
export type DocumentVersionSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    fileSizeBytes?: Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    reviewedById?: Prisma.SortOrder;
};
export type DocumentVersionCreateNestedManyWithoutUploadedByInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutUploadedByInput, Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput> | Prisma.DocumentVersionCreateWithoutUploadedByInput[] | Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutUploadedByInput | Prisma.DocumentVersionCreateOrConnectWithoutUploadedByInput[];
    createMany?: Prisma.DocumentVersionCreateManyUploadedByInputEnvelope;
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
};
export type DocumentVersionCreateNestedManyWithoutReviewedByInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutReviewedByInput, Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput> | Prisma.DocumentVersionCreateWithoutReviewedByInput[] | Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutReviewedByInput | Prisma.DocumentVersionCreateOrConnectWithoutReviewedByInput[];
    createMany?: Prisma.DocumentVersionCreateManyReviewedByInputEnvelope;
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
};
export type DocumentVersionUncheckedCreateNestedManyWithoutUploadedByInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutUploadedByInput, Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput> | Prisma.DocumentVersionCreateWithoutUploadedByInput[] | Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutUploadedByInput | Prisma.DocumentVersionCreateOrConnectWithoutUploadedByInput[];
    createMany?: Prisma.DocumentVersionCreateManyUploadedByInputEnvelope;
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
};
export type DocumentVersionUncheckedCreateNestedManyWithoutReviewedByInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutReviewedByInput, Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput> | Prisma.DocumentVersionCreateWithoutReviewedByInput[] | Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutReviewedByInput | Prisma.DocumentVersionCreateOrConnectWithoutReviewedByInput[];
    createMany?: Prisma.DocumentVersionCreateManyReviewedByInputEnvelope;
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
};
export type DocumentVersionUpdateManyWithoutUploadedByNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutUploadedByInput, Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput> | Prisma.DocumentVersionCreateWithoutUploadedByInput[] | Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutUploadedByInput | Prisma.DocumentVersionCreateOrConnectWithoutUploadedByInput[];
    upsert?: Prisma.DocumentVersionUpsertWithWhereUniqueWithoutUploadedByInput | Prisma.DocumentVersionUpsertWithWhereUniqueWithoutUploadedByInput[];
    createMany?: Prisma.DocumentVersionCreateManyUploadedByInputEnvelope;
    set?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    disconnect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    delete?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    update?: Prisma.DocumentVersionUpdateWithWhereUniqueWithoutUploadedByInput | Prisma.DocumentVersionUpdateWithWhereUniqueWithoutUploadedByInput[];
    updateMany?: Prisma.DocumentVersionUpdateManyWithWhereWithoutUploadedByInput | Prisma.DocumentVersionUpdateManyWithWhereWithoutUploadedByInput[];
    deleteMany?: Prisma.DocumentVersionScalarWhereInput | Prisma.DocumentVersionScalarWhereInput[];
};
export type DocumentVersionUpdateManyWithoutReviewedByNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutReviewedByInput, Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput> | Prisma.DocumentVersionCreateWithoutReviewedByInput[] | Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutReviewedByInput | Prisma.DocumentVersionCreateOrConnectWithoutReviewedByInput[];
    upsert?: Prisma.DocumentVersionUpsertWithWhereUniqueWithoutReviewedByInput | Prisma.DocumentVersionUpsertWithWhereUniqueWithoutReviewedByInput[];
    createMany?: Prisma.DocumentVersionCreateManyReviewedByInputEnvelope;
    set?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    disconnect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    delete?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    update?: Prisma.DocumentVersionUpdateWithWhereUniqueWithoutReviewedByInput | Prisma.DocumentVersionUpdateWithWhereUniqueWithoutReviewedByInput[];
    updateMany?: Prisma.DocumentVersionUpdateManyWithWhereWithoutReviewedByInput | Prisma.DocumentVersionUpdateManyWithWhereWithoutReviewedByInput[];
    deleteMany?: Prisma.DocumentVersionScalarWhereInput | Prisma.DocumentVersionScalarWhereInput[];
};
export type DocumentVersionUncheckedUpdateManyWithoutUploadedByNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutUploadedByInput, Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput> | Prisma.DocumentVersionCreateWithoutUploadedByInput[] | Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutUploadedByInput | Prisma.DocumentVersionCreateOrConnectWithoutUploadedByInput[];
    upsert?: Prisma.DocumentVersionUpsertWithWhereUniqueWithoutUploadedByInput | Prisma.DocumentVersionUpsertWithWhereUniqueWithoutUploadedByInput[];
    createMany?: Prisma.DocumentVersionCreateManyUploadedByInputEnvelope;
    set?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    disconnect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    delete?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    update?: Prisma.DocumentVersionUpdateWithWhereUniqueWithoutUploadedByInput | Prisma.DocumentVersionUpdateWithWhereUniqueWithoutUploadedByInput[];
    updateMany?: Prisma.DocumentVersionUpdateManyWithWhereWithoutUploadedByInput | Prisma.DocumentVersionUpdateManyWithWhereWithoutUploadedByInput[];
    deleteMany?: Prisma.DocumentVersionScalarWhereInput | Prisma.DocumentVersionScalarWhereInput[];
};
export type DocumentVersionUncheckedUpdateManyWithoutReviewedByNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutReviewedByInput, Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput> | Prisma.DocumentVersionCreateWithoutReviewedByInput[] | Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutReviewedByInput | Prisma.DocumentVersionCreateOrConnectWithoutReviewedByInput[];
    upsert?: Prisma.DocumentVersionUpsertWithWhereUniqueWithoutReviewedByInput | Prisma.DocumentVersionUpsertWithWhereUniqueWithoutReviewedByInput[];
    createMany?: Prisma.DocumentVersionCreateManyReviewedByInputEnvelope;
    set?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    disconnect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    delete?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    update?: Prisma.DocumentVersionUpdateWithWhereUniqueWithoutReviewedByInput | Prisma.DocumentVersionUpdateWithWhereUniqueWithoutReviewedByInput[];
    updateMany?: Prisma.DocumentVersionUpdateManyWithWhereWithoutReviewedByInput | Prisma.DocumentVersionUpdateManyWithWhereWithoutReviewedByInput[];
    deleteMany?: Prisma.DocumentVersionScalarWhereInput | Prisma.DocumentVersionScalarWhereInput[];
};
export type DocumentVersionCreateNestedManyWithoutDocumentInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutDocumentInput, Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput> | Prisma.DocumentVersionCreateWithoutDocumentInput[] | Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutDocumentInput | Prisma.DocumentVersionCreateOrConnectWithoutDocumentInput[];
    createMany?: Prisma.DocumentVersionCreateManyDocumentInputEnvelope;
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
};
export type DocumentVersionUncheckedCreateNestedManyWithoutDocumentInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutDocumentInput, Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput> | Prisma.DocumentVersionCreateWithoutDocumentInput[] | Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutDocumentInput | Prisma.DocumentVersionCreateOrConnectWithoutDocumentInput[];
    createMany?: Prisma.DocumentVersionCreateManyDocumentInputEnvelope;
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
};
export type DocumentVersionUpdateManyWithoutDocumentNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutDocumentInput, Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput> | Prisma.DocumentVersionCreateWithoutDocumentInput[] | Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutDocumentInput | Prisma.DocumentVersionCreateOrConnectWithoutDocumentInput[];
    upsert?: Prisma.DocumentVersionUpsertWithWhereUniqueWithoutDocumentInput | Prisma.DocumentVersionUpsertWithWhereUniqueWithoutDocumentInput[];
    createMany?: Prisma.DocumentVersionCreateManyDocumentInputEnvelope;
    set?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    disconnect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    delete?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    update?: Prisma.DocumentVersionUpdateWithWhereUniqueWithoutDocumentInput | Prisma.DocumentVersionUpdateWithWhereUniqueWithoutDocumentInput[];
    updateMany?: Prisma.DocumentVersionUpdateManyWithWhereWithoutDocumentInput | Prisma.DocumentVersionUpdateManyWithWhereWithoutDocumentInput[];
    deleteMany?: Prisma.DocumentVersionScalarWhereInput | Prisma.DocumentVersionScalarWhereInput[];
};
export type DocumentVersionUncheckedUpdateManyWithoutDocumentNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentVersionCreateWithoutDocumentInput, Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput> | Prisma.DocumentVersionCreateWithoutDocumentInput[] | Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput[];
    connectOrCreate?: Prisma.DocumentVersionCreateOrConnectWithoutDocumentInput | Prisma.DocumentVersionCreateOrConnectWithoutDocumentInput[];
    upsert?: Prisma.DocumentVersionUpsertWithWhereUniqueWithoutDocumentInput | Prisma.DocumentVersionUpsertWithWhereUniqueWithoutDocumentInput[];
    createMany?: Prisma.DocumentVersionCreateManyDocumentInputEnvelope;
    set?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    disconnect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    delete?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    connect?: Prisma.DocumentVersionWhereUniqueInput | Prisma.DocumentVersionWhereUniqueInput[];
    update?: Prisma.DocumentVersionUpdateWithWhereUniqueWithoutDocumentInput | Prisma.DocumentVersionUpdateWithWhereUniqueWithoutDocumentInput[];
    updateMany?: Prisma.DocumentVersionUpdateManyWithWhereWithoutDocumentInput | Prisma.DocumentVersionUpdateManyWithWhereWithoutDocumentInput[];
    deleteMany?: Prisma.DocumentVersionScalarWhereInput | Prisma.DocumentVersionScalarWhereInput[];
};
export type EnumDocumentStatusFieldUpdateOperationsInput = {
    set?: $Enums.DocumentStatus;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type DocumentVersionCreateWithoutUploadedByInput = {
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedAt?: Date | string;
    reviewedAt?: Date | string | null;
    document: Prisma.DocumentCreateNestedOneWithoutVersionsInput;
    reviewedBy?: Prisma.UserCreateNestedOneWithoutReviewedVersionsInput;
};
export type DocumentVersionUncheckedCreateWithoutUploadedByInput = {
    id?: number;
    documentId: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedAt?: Date | string;
    reviewedById?: number | null;
    reviewedAt?: Date | string | null;
};
export type DocumentVersionCreateOrConnectWithoutUploadedByInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentVersionCreateWithoutUploadedByInput, Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput>;
};
export type DocumentVersionCreateManyUploadedByInputEnvelope = {
    data: Prisma.DocumentVersionCreateManyUploadedByInput | Prisma.DocumentVersionCreateManyUploadedByInput[];
    skipDuplicates?: boolean;
};
export type DocumentVersionCreateWithoutReviewedByInput = {
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedAt?: Date | string;
    reviewedAt?: Date | string | null;
    document: Prisma.DocumentCreateNestedOneWithoutVersionsInput;
    uploadedBy: Prisma.UserCreateNestedOneWithoutUploadedVersionsInput;
};
export type DocumentVersionUncheckedCreateWithoutReviewedByInput = {
    id?: number;
    documentId: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedById: number;
    uploadedAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type DocumentVersionCreateOrConnectWithoutReviewedByInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentVersionCreateWithoutReviewedByInput, Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput>;
};
export type DocumentVersionCreateManyReviewedByInputEnvelope = {
    data: Prisma.DocumentVersionCreateManyReviewedByInput | Prisma.DocumentVersionCreateManyReviewedByInput[];
    skipDuplicates?: boolean;
};
export type DocumentVersionUpsertWithWhereUniqueWithoutUploadedByInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocumentVersionUpdateWithoutUploadedByInput, Prisma.DocumentVersionUncheckedUpdateWithoutUploadedByInput>;
    create: Prisma.XOR<Prisma.DocumentVersionCreateWithoutUploadedByInput, Prisma.DocumentVersionUncheckedCreateWithoutUploadedByInput>;
};
export type DocumentVersionUpdateWithWhereUniqueWithoutUploadedByInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocumentVersionUpdateWithoutUploadedByInput, Prisma.DocumentVersionUncheckedUpdateWithoutUploadedByInput>;
};
export type DocumentVersionUpdateManyWithWhereWithoutUploadedByInput = {
    where: Prisma.DocumentVersionScalarWhereInput;
    data: Prisma.XOR<Prisma.DocumentVersionUpdateManyMutationInput, Prisma.DocumentVersionUncheckedUpdateManyWithoutUploadedByInput>;
};
export type DocumentVersionScalarWhereInput = {
    AND?: Prisma.DocumentVersionScalarWhereInput | Prisma.DocumentVersionScalarWhereInput[];
    OR?: Prisma.DocumentVersionScalarWhereInput[];
    NOT?: Prisma.DocumentVersionScalarWhereInput | Prisma.DocumentVersionScalarWhereInput[];
    id?: Prisma.IntFilter<"DocumentVersion"> | number;
    documentId?: Prisma.IntFilter<"DocumentVersion"> | number;
    version?: Prisma.IntFilter<"DocumentVersion"> | number;
    originalName?: Prisma.StringFilter<"DocumentVersion"> | string;
    storageKey?: Prisma.StringFilter<"DocumentVersion"> | string;
    mimeType?: Prisma.StringFilter<"DocumentVersion"> | string;
    fileSizeBytes?: Prisma.IntFilter<"DocumentVersion"> | number;
    status?: Prisma.EnumDocumentStatusFilter<"DocumentVersion"> | $Enums.DocumentStatus;
    rejectionReason?: Prisma.StringNullableFilter<"DocumentVersion"> | string | null;
    uploadedById?: Prisma.IntFilter<"DocumentVersion"> | number;
    uploadedAt?: Prisma.DateTimeFilter<"DocumentVersion"> | Date | string;
    reviewedById?: Prisma.IntNullableFilter<"DocumentVersion"> | number | null;
    reviewedAt?: Prisma.DateTimeNullableFilter<"DocumentVersion"> | Date | string | null;
};
export type DocumentVersionUpsertWithWhereUniqueWithoutReviewedByInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocumentVersionUpdateWithoutReviewedByInput, Prisma.DocumentVersionUncheckedUpdateWithoutReviewedByInput>;
    create: Prisma.XOR<Prisma.DocumentVersionCreateWithoutReviewedByInput, Prisma.DocumentVersionUncheckedCreateWithoutReviewedByInput>;
};
export type DocumentVersionUpdateWithWhereUniqueWithoutReviewedByInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocumentVersionUpdateWithoutReviewedByInput, Prisma.DocumentVersionUncheckedUpdateWithoutReviewedByInput>;
};
export type DocumentVersionUpdateManyWithWhereWithoutReviewedByInput = {
    where: Prisma.DocumentVersionScalarWhereInput;
    data: Prisma.XOR<Prisma.DocumentVersionUpdateManyMutationInput, Prisma.DocumentVersionUncheckedUpdateManyWithoutReviewedByInput>;
};
export type DocumentVersionCreateWithoutDocumentInput = {
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedAt?: Date | string;
    reviewedAt?: Date | string | null;
    uploadedBy: Prisma.UserCreateNestedOneWithoutUploadedVersionsInput;
    reviewedBy?: Prisma.UserCreateNestedOneWithoutReviewedVersionsInput;
};
export type DocumentVersionUncheckedCreateWithoutDocumentInput = {
    id?: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedById: number;
    uploadedAt?: Date | string;
    reviewedById?: number | null;
    reviewedAt?: Date | string | null;
};
export type DocumentVersionCreateOrConnectWithoutDocumentInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentVersionCreateWithoutDocumentInput, Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput>;
};
export type DocumentVersionCreateManyDocumentInputEnvelope = {
    data: Prisma.DocumentVersionCreateManyDocumentInput | Prisma.DocumentVersionCreateManyDocumentInput[];
    skipDuplicates?: boolean;
};
export type DocumentVersionUpsertWithWhereUniqueWithoutDocumentInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocumentVersionUpdateWithoutDocumentInput, Prisma.DocumentVersionUncheckedUpdateWithoutDocumentInput>;
    create: Prisma.XOR<Prisma.DocumentVersionCreateWithoutDocumentInput, Prisma.DocumentVersionUncheckedCreateWithoutDocumentInput>;
};
export type DocumentVersionUpdateWithWhereUniqueWithoutDocumentInput = {
    where: Prisma.DocumentVersionWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocumentVersionUpdateWithoutDocumentInput, Prisma.DocumentVersionUncheckedUpdateWithoutDocumentInput>;
};
export type DocumentVersionUpdateManyWithWhereWithoutDocumentInput = {
    where: Prisma.DocumentVersionScalarWhereInput;
    data: Prisma.XOR<Prisma.DocumentVersionUpdateManyMutationInput, Prisma.DocumentVersionUncheckedUpdateManyWithoutDocumentInput>;
};
export type DocumentVersionCreateManyUploadedByInput = {
    id?: number;
    documentId: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedAt?: Date | string;
    reviewedById?: number | null;
    reviewedAt?: Date | string | null;
};
export type DocumentVersionCreateManyReviewedByInput = {
    id?: number;
    documentId: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedById: number;
    uploadedAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type DocumentVersionUpdateWithoutUploadedByInput = {
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    document?: Prisma.DocumentUpdateOneRequiredWithoutVersionsNestedInput;
    reviewedBy?: Prisma.UserUpdateOneWithoutReviewedVersionsNestedInput;
};
export type DocumentVersionUncheckedUpdateWithoutUploadedByInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    documentId?: Prisma.IntFieldUpdateOperationsInput | number;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionUncheckedUpdateManyWithoutUploadedByInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    documentId?: Prisma.IntFieldUpdateOperationsInput | number;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionUpdateWithoutReviewedByInput = {
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    document?: Prisma.DocumentUpdateOneRequiredWithoutVersionsNestedInput;
    uploadedBy?: Prisma.UserUpdateOneRequiredWithoutUploadedVersionsNestedInput;
};
export type DocumentVersionUncheckedUpdateWithoutReviewedByInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    documentId?: Prisma.IntFieldUpdateOperationsInput | number;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.IntFieldUpdateOperationsInput | number;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionUncheckedUpdateManyWithoutReviewedByInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    documentId?: Prisma.IntFieldUpdateOperationsInput | number;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.IntFieldUpdateOperationsInput | number;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionCreateManyDocumentInput = {
    id?: number;
    version: number;
    originalName: string;
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    status?: $Enums.DocumentStatus;
    rejectionReason?: string | null;
    uploadedById: number;
    uploadedAt?: Date | string;
    reviewedById?: number | null;
    reviewedAt?: Date | string | null;
};
export type DocumentVersionUpdateWithoutDocumentInput = {
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    uploadedBy?: Prisma.UserUpdateOneRequiredWithoutUploadedVersionsNestedInput;
    reviewedBy?: Prisma.UserUpdateOneWithoutReviewedVersionsNestedInput;
};
export type DocumentVersionUncheckedUpdateWithoutDocumentInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.IntFieldUpdateOperationsInput | number;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionUncheckedUpdateManyWithoutDocumentInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus;
    rejectionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.IntFieldUpdateOperationsInput | number;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DocumentVersionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    documentId?: boolean;
    version?: boolean;
    originalName?: boolean;
    storageKey?: boolean;
    mimeType?: boolean;
    fileSizeBytes?: boolean;
    status?: boolean;
    rejectionReason?: boolean;
    uploadedById?: boolean;
    uploadedAt?: boolean;
    reviewedById?: boolean;
    reviewedAt?: boolean;
    document?: boolean | Prisma.DocumentDefaultArgs<ExtArgs>;
    uploadedBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    reviewedBy?: boolean | Prisma.DocumentVersion$reviewedByArgs<ExtArgs>;
}, ExtArgs["result"]["documentVersion"]>;
export type DocumentVersionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    documentId?: boolean;
    version?: boolean;
    originalName?: boolean;
    storageKey?: boolean;
    mimeType?: boolean;
    fileSizeBytes?: boolean;
    status?: boolean;
    rejectionReason?: boolean;
    uploadedById?: boolean;
    uploadedAt?: boolean;
    reviewedById?: boolean;
    reviewedAt?: boolean;
    document?: boolean | Prisma.DocumentDefaultArgs<ExtArgs>;
    uploadedBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    reviewedBy?: boolean | Prisma.DocumentVersion$reviewedByArgs<ExtArgs>;
}, ExtArgs["result"]["documentVersion"]>;
export type DocumentVersionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    documentId?: boolean;
    version?: boolean;
    originalName?: boolean;
    storageKey?: boolean;
    mimeType?: boolean;
    fileSizeBytes?: boolean;
    status?: boolean;
    rejectionReason?: boolean;
    uploadedById?: boolean;
    uploadedAt?: boolean;
    reviewedById?: boolean;
    reviewedAt?: boolean;
    document?: boolean | Prisma.DocumentDefaultArgs<ExtArgs>;
    uploadedBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    reviewedBy?: boolean | Prisma.DocumentVersion$reviewedByArgs<ExtArgs>;
}, ExtArgs["result"]["documentVersion"]>;
export type DocumentVersionSelectScalar = {
    id?: boolean;
    documentId?: boolean;
    version?: boolean;
    originalName?: boolean;
    storageKey?: boolean;
    mimeType?: boolean;
    fileSizeBytes?: boolean;
    status?: boolean;
    rejectionReason?: boolean;
    uploadedById?: boolean;
    uploadedAt?: boolean;
    reviewedById?: boolean;
    reviewedAt?: boolean;
};
export type DocumentVersionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "documentId" | "version" | "originalName" | "storageKey" | "mimeType" | "fileSizeBytes" | "status" | "rejectionReason" | "uploadedById" | "uploadedAt" | "reviewedById" | "reviewedAt", ExtArgs["result"]["documentVersion"]>;
export type DocumentVersionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    document?: boolean | Prisma.DocumentDefaultArgs<ExtArgs>;
    uploadedBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    reviewedBy?: boolean | Prisma.DocumentVersion$reviewedByArgs<ExtArgs>;
};
export type DocumentVersionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    document?: boolean | Prisma.DocumentDefaultArgs<ExtArgs>;
    uploadedBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    reviewedBy?: boolean | Prisma.DocumentVersion$reviewedByArgs<ExtArgs>;
};
export type DocumentVersionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    document?: boolean | Prisma.DocumentDefaultArgs<ExtArgs>;
    uploadedBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    reviewedBy?: boolean | Prisma.DocumentVersion$reviewedByArgs<ExtArgs>;
};
export type $DocumentVersionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "DocumentVersion";
    objects: {
        document: Prisma.$DocumentPayload<ExtArgs>;
        uploadedBy: Prisma.$UserPayload<ExtArgs>;
        reviewedBy: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        documentId: number;
        version: number;
        originalName: string;
        storageKey: string;
        mimeType: string;
        fileSizeBytes: number;
        status: $Enums.DocumentStatus;
        rejectionReason: string | null;
        uploadedById: number;
        uploadedAt: Date;
        reviewedById: number | null;
        reviewedAt: Date | null;
    }, ExtArgs["result"]["documentVersion"]>;
    composites: {};
};
export type DocumentVersionGetPayload<S extends boolean | null | undefined | DocumentVersionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload, S>;
export type DocumentVersionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DocumentVersionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DocumentVersionCountAggregateInputType | true;
};
export interface DocumentVersionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['DocumentVersion'];
        meta: {
            name: 'DocumentVersion';
        };
    };
    findUnique<T extends DocumentVersionFindUniqueArgs>(args: Prisma.SelectSubset<T, DocumentVersionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DocumentVersionClient<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DocumentVersionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DocumentVersionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DocumentVersionClient<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DocumentVersionFindFirstArgs>(args?: Prisma.SelectSubset<T, DocumentVersionFindFirstArgs<ExtArgs>>): Prisma.Prisma__DocumentVersionClient<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DocumentVersionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DocumentVersionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DocumentVersionClient<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DocumentVersionFindManyArgs>(args?: Prisma.SelectSubset<T, DocumentVersionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DocumentVersionCreateArgs>(args: Prisma.SelectSubset<T, DocumentVersionCreateArgs<ExtArgs>>): Prisma.Prisma__DocumentVersionClient<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DocumentVersionCreateManyArgs>(args?: Prisma.SelectSubset<T, DocumentVersionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DocumentVersionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DocumentVersionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DocumentVersionDeleteArgs>(args: Prisma.SelectSubset<T, DocumentVersionDeleteArgs<ExtArgs>>): Prisma.Prisma__DocumentVersionClient<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DocumentVersionUpdateArgs>(args: Prisma.SelectSubset<T, DocumentVersionUpdateArgs<ExtArgs>>): Prisma.Prisma__DocumentVersionClient<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DocumentVersionDeleteManyArgs>(args?: Prisma.SelectSubset<T, DocumentVersionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DocumentVersionUpdateManyArgs>(args: Prisma.SelectSubset<T, DocumentVersionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DocumentVersionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DocumentVersionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DocumentVersionUpsertArgs>(args: Prisma.SelectSubset<T, DocumentVersionUpsertArgs<ExtArgs>>): Prisma.Prisma__DocumentVersionClient<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DocumentVersionCountArgs>(args?: Prisma.Subset<T, DocumentVersionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DocumentVersionCountAggregateOutputType> : number>;
    aggregate<T extends DocumentVersionAggregateArgs>(args: Prisma.Subset<T, DocumentVersionAggregateArgs>): Prisma.PrismaPromise<GetDocumentVersionAggregateType<T>>;
    groupBy<T extends DocumentVersionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DocumentVersionGroupByArgs['orderBy'];
    } : {
        orderBy?: DocumentVersionGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DocumentVersionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentVersionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DocumentVersionFieldRefs;
}
export interface Prisma__DocumentVersionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    document<T extends Prisma.DocumentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DocumentDefaultArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    uploadedBy<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    reviewedBy<T extends Prisma.DocumentVersion$reviewedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DocumentVersion$reviewedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DocumentVersionFieldRefs {
    readonly id: Prisma.FieldRef<"DocumentVersion", 'Int'>;
    readonly documentId: Prisma.FieldRef<"DocumentVersion", 'Int'>;
    readonly version: Prisma.FieldRef<"DocumentVersion", 'Int'>;
    readonly originalName: Prisma.FieldRef<"DocumentVersion", 'String'>;
    readonly storageKey: Prisma.FieldRef<"DocumentVersion", 'String'>;
    readonly mimeType: Prisma.FieldRef<"DocumentVersion", 'String'>;
    readonly fileSizeBytes: Prisma.FieldRef<"DocumentVersion", 'Int'>;
    readonly status: Prisma.FieldRef<"DocumentVersion", 'DocumentStatus'>;
    readonly rejectionReason: Prisma.FieldRef<"DocumentVersion", 'String'>;
    readonly uploadedById: Prisma.FieldRef<"DocumentVersion", 'Int'>;
    readonly uploadedAt: Prisma.FieldRef<"DocumentVersion", 'DateTime'>;
    readonly reviewedById: Prisma.FieldRef<"DocumentVersion", 'Int'>;
    readonly reviewedAt: Prisma.FieldRef<"DocumentVersion", 'DateTime'>;
}
export type DocumentVersionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    where: Prisma.DocumentVersionWhereUniqueInput;
};
export type DocumentVersionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    where: Prisma.DocumentVersionWhereUniqueInput;
};
export type DocumentVersionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    where?: Prisma.DocumentVersionWhereInput;
    orderBy?: Prisma.DocumentVersionOrderByWithRelationInput | Prisma.DocumentVersionOrderByWithRelationInput[];
    cursor?: Prisma.DocumentVersionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentVersionScalarFieldEnum | Prisma.DocumentVersionScalarFieldEnum[];
};
export type DocumentVersionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    where?: Prisma.DocumentVersionWhereInput;
    orderBy?: Prisma.DocumentVersionOrderByWithRelationInput | Prisma.DocumentVersionOrderByWithRelationInput[];
    cursor?: Prisma.DocumentVersionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentVersionScalarFieldEnum | Prisma.DocumentVersionScalarFieldEnum[];
};
export type DocumentVersionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    where?: Prisma.DocumentVersionWhereInput;
    orderBy?: Prisma.DocumentVersionOrderByWithRelationInput | Prisma.DocumentVersionOrderByWithRelationInput[];
    cursor?: Prisma.DocumentVersionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentVersionScalarFieldEnum | Prisma.DocumentVersionScalarFieldEnum[];
};
export type DocumentVersionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentVersionCreateInput, Prisma.DocumentVersionUncheckedCreateInput>;
};
export type DocumentVersionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DocumentVersionCreateManyInput | Prisma.DocumentVersionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DocumentVersionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    data: Prisma.DocumentVersionCreateManyInput | Prisma.DocumentVersionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DocumentVersionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DocumentVersionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentVersionUpdateInput, Prisma.DocumentVersionUncheckedUpdateInput>;
    where: Prisma.DocumentVersionWhereUniqueInput;
};
export type DocumentVersionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DocumentVersionUpdateManyMutationInput, Prisma.DocumentVersionUncheckedUpdateManyInput>;
    where?: Prisma.DocumentVersionWhereInput;
    limit?: number;
};
export type DocumentVersionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentVersionUpdateManyMutationInput, Prisma.DocumentVersionUncheckedUpdateManyInput>;
    where?: Prisma.DocumentVersionWhereInput;
    limit?: number;
    include?: Prisma.DocumentVersionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DocumentVersionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    where: Prisma.DocumentVersionWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentVersionCreateInput, Prisma.DocumentVersionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DocumentVersionUpdateInput, Prisma.DocumentVersionUncheckedUpdateInput>;
};
export type DocumentVersionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
    where: Prisma.DocumentVersionWhereUniqueInput;
};
export type DocumentVersionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentVersionWhereInput;
    limit?: number;
};
export type DocumentVersion$reviewedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type DocumentVersionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentVersionSelect<ExtArgs> | null;
    omit?: Prisma.DocumentVersionOmit<ExtArgs> | null;
    include?: Prisma.DocumentVersionInclude<ExtArgs> | null;
};
