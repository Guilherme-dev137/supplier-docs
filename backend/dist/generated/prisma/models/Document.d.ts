import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DocumentModel = runtime.Types.Result.DefaultSelection<Prisma.$DocumentPayload>;
export type AggregateDocument = {
    _count: DocumentCountAggregateOutputType | null;
    _avg: DocumentAvgAggregateOutputType | null;
    _sum: DocumentSumAggregateOutputType | null;
    _min: DocumentMinAggregateOutputType | null;
    _max: DocumentMaxAggregateOutputType | null;
};
export type DocumentAvgAggregateOutputType = {
    id: number | null;
    orderId: number | null;
};
export type DocumentSumAggregateOutputType = {
    id: number | null;
    orderId: number | null;
};
export type DocumentMinAggregateOutputType = {
    id: number | null;
    orderId: number | null;
    typeCode: $Enums.DocumentTypeCode | null;
    createdAt: Date | null;
};
export type DocumentMaxAggregateOutputType = {
    id: number | null;
    orderId: number | null;
    typeCode: $Enums.DocumentTypeCode | null;
    createdAt: Date | null;
};
export type DocumentCountAggregateOutputType = {
    id: number;
    orderId: number;
    typeCode: number;
    createdAt: number;
    _all: number;
};
export type DocumentAvgAggregateInputType = {
    id?: true;
    orderId?: true;
};
export type DocumentSumAggregateInputType = {
    id?: true;
    orderId?: true;
};
export type DocumentMinAggregateInputType = {
    id?: true;
    orderId?: true;
    typeCode?: true;
    createdAt?: true;
};
export type DocumentMaxAggregateInputType = {
    id?: true;
    orderId?: true;
    typeCode?: true;
    createdAt?: true;
};
export type DocumentCountAggregateInputType = {
    id?: true;
    orderId?: true;
    typeCode?: true;
    createdAt?: true;
    _all?: true;
};
export type DocumentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentWhereInput;
    orderBy?: Prisma.DocumentOrderByWithRelationInput | Prisma.DocumentOrderByWithRelationInput[];
    cursor?: Prisma.DocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DocumentCountAggregateInputType;
    _avg?: DocumentAvgAggregateInputType;
    _sum?: DocumentSumAggregateInputType;
    _min?: DocumentMinAggregateInputType;
    _max?: DocumentMaxAggregateInputType;
};
export type GetDocumentAggregateType<T extends DocumentAggregateArgs> = {
    [P in keyof T & keyof AggregateDocument]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDocument[P]> : Prisma.GetScalarType<T[P], AggregateDocument[P]>;
};
export type DocumentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentWhereInput;
    orderBy?: Prisma.DocumentOrderByWithAggregationInput | Prisma.DocumentOrderByWithAggregationInput[];
    by: Prisma.DocumentScalarFieldEnum[] | Prisma.DocumentScalarFieldEnum;
    having?: Prisma.DocumentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DocumentCountAggregateInputType | true;
    _avg?: DocumentAvgAggregateInputType;
    _sum?: DocumentSumAggregateInputType;
    _min?: DocumentMinAggregateInputType;
    _max?: DocumentMaxAggregateInputType;
};
export type DocumentGroupByOutputType = {
    id: number;
    orderId: number;
    typeCode: $Enums.DocumentTypeCode;
    createdAt: Date;
    _count: DocumentCountAggregateOutputType | null;
    _avg: DocumentAvgAggregateOutputType | null;
    _sum: DocumentSumAggregateOutputType | null;
    _min: DocumentMinAggregateOutputType | null;
    _max: DocumentMaxAggregateOutputType | null;
};
export type GetDocumentGroupByPayload<T extends DocumentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DocumentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DocumentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DocumentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DocumentGroupByOutputType[P]>;
}>>;
export type DocumentWhereInput = {
    AND?: Prisma.DocumentWhereInput | Prisma.DocumentWhereInput[];
    OR?: Prisma.DocumentWhereInput[];
    NOT?: Prisma.DocumentWhereInput | Prisma.DocumentWhereInput[];
    id?: Prisma.IntFilter<"Document"> | number;
    orderId?: Prisma.IntFilter<"Document"> | number;
    typeCode?: Prisma.EnumDocumentTypeCodeFilter<"Document"> | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeFilter<"Document"> | Date | string;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
    type?: Prisma.XOR<Prisma.DocumentTypeScalarRelationFilter, Prisma.DocumentTypeWhereInput>;
    versions?: Prisma.DocumentVersionListRelationFilter;
};
export type DocumentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    typeCode?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    order?: Prisma.OrderOrderByWithRelationInput;
    type?: Prisma.DocumentTypeOrderByWithRelationInput;
    versions?: Prisma.DocumentVersionOrderByRelationAggregateInput;
};
export type DocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    orderId_typeCode?: Prisma.DocumentOrderIdTypeCodeCompoundUniqueInput;
    AND?: Prisma.DocumentWhereInput | Prisma.DocumentWhereInput[];
    OR?: Prisma.DocumentWhereInput[];
    NOT?: Prisma.DocumentWhereInput | Prisma.DocumentWhereInput[];
    orderId?: Prisma.IntFilter<"Document"> | number;
    typeCode?: Prisma.EnumDocumentTypeCodeFilter<"Document"> | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeFilter<"Document"> | Date | string;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
    type?: Prisma.XOR<Prisma.DocumentTypeScalarRelationFilter, Prisma.DocumentTypeWhereInput>;
    versions?: Prisma.DocumentVersionListRelationFilter;
}, "id" | "orderId_typeCode">;
export type DocumentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    typeCode?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.DocumentCountOrderByAggregateInput;
    _avg?: Prisma.DocumentAvgOrderByAggregateInput;
    _max?: Prisma.DocumentMaxOrderByAggregateInput;
    _min?: Prisma.DocumentMinOrderByAggregateInput;
    _sum?: Prisma.DocumentSumOrderByAggregateInput;
};
export type DocumentScalarWhereWithAggregatesInput = {
    AND?: Prisma.DocumentScalarWhereWithAggregatesInput | Prisma.DocumentScalarWhereWithAggregatesInput[];
    OR?: Prisma.DocumentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DocumentScalarWhereWithAggregatesInput | Prisma.DocumentScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Document"> | number;
    orderId?: Prisma.IntWithAggregatesFilter<"Document"> | number;
    typeCode?: Prisma.EnumDocumentTypeCodeWithAggregatesFilter<"Document"> | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Document"> | Date | string;
};
export type DocumentCreateInput = {
    createdAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutDocumentsInput;
    type: Prisma.DocumentTypeCreateNestedOneWithoutDocumentsInput;
    versions?: Prisma.DocumentVersionCreateNestedManyWithoutDocumentInput;
};
export type DocumentUncheckedCreateInput = {
    id?: number;
    orderId: number;
    typeCode: $Enums.DocumentTypeCode;
    createdAt?: Date | string;
    versions?: Prisma.DocumentVersionUncheckedCreateNestedManyWithoutDocumentInput;
};
export type DocumentUpdateInput = {
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutDocumentsNestedInput;
    type?: Prisma.DocumentTypeUpdateOneRequiredWithoutDocumentsNestedInput;
    versions?: Prisma.DocumentVersionUpdateManyWithoutDocumentNestedInput;
};
export type DocumentUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderId?: Prisma.IntFieldUpdateOperationsInput | number;
    typeCode?: Prisma.EnumDocumentTypeCodeFieldUpdateOperationsInput | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    versions?: Prisma.DocumentVersionUncheckedUpdateManyWithoutDocumentNestedInput;
};
export type DocumentCreateManyInput = {
    id?: number;
    orderId: number;
    typeCode: $Enums.DocumentTypeCode;
    createdAt?: Date | string;
};
export type DocumentUpdateManyMutationInput = {
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderId?: Prisma.IntFieldUpdateOperationsInput | number;
    typeCode?: Prisma.EnumDocumentTypeCodeFieldUpdateOperationsInput | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentListRelationFilter = {
    every?: Prisma.DocumentWhereInput;
    some?: Prisma.DocumentWhereInput;
    none?: Prisma.DocumentWhereInput;
};
export type DocumentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DocumentOrderIdTypeCodeCompoundUniqueInput = {
    orderId: number;
    typeCode: $Enums.DocumentTypeCode;
};
export type DocumentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    typeCode?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type DocumentAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
};
export type DocumentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    typeCode?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type DocumentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    typeCode?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type DocumentSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
};
export type DocumentScalarRelationFilter = {
    is?: Prisma.DocumentWhereInput;
    isNot?: Prisma.DocumentWhereInput;
};
export type DocumentCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutOrderInput, Prisma.DocumentUncheckedCreateWithoutOrderInput> | Prisma.DocumentCreateWithoutOrderInput[] | Prisma.DocumentUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutOrderInput | Prisma.DocumentCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.DocumentCreateManyOrderInputEnvelope;
    connect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
};
export type DocumentUncheckedCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutOrderInput, Prisma.DocumentUncheckedCreateWithoutOrderInput> | Prisma.DocumentCreateWithoutOrderInput[] | Prisma.DocumentUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutOrderInput | Prisma.DocumentCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.DocumentCreateManyOrderInputEnvelope;
    connect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
};
export type DocumentUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutOrderInput, Prisma.DocumentUncheckedCreateWithoutOrderInput> | Prisma.DocumentCreateWithoutOrderInput[] | Prisma.DocumentUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutOrderInput | Prisma.DocumentCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.DocumentUpsertWithWhereUniqueWithoutOrderInput | Prisma.DocumentUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.DocumentCreateManyOrderInputEnvelope;
    set?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    disconnect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    delete?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    connect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    update?: Prisma.DocumentUpdateWithWhereUniqueWithoutOrderInput | Prisma.DocumentUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.DocumentUpdateManyWithWhereWithoutOrderInput | Prisma.DocumentUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.DocumentScalarWhereInput | Prisma.DocumentScalarWhereInput[];
};
export type DocumentUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutOrderInput, Prisma.DocumentUncheckedCreateWithoutOrderInput> | Prisma.DocumentCreateWithoutOrderInput[] | Prisma.DocumentUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutOrderInput | Prisma.DocumentCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.DocumentUpsertWithWhereUniqueWithoutOrderInput | Prisma.DocumentUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.DocumentCreateManyOrderInputEnvelope;
    set?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    disconnect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    delete?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    connect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    update?: Prisma.DocumentUpdateWithWhereUniqueWithoutOrderInput | Prisma.DocumentUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.DocumentUpdateManyWithWhereWithoutOrderInput | Prisma.DocumentUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.DocumentScalarWhereInput | Prisma.DocumentScalarWhereInput[];
};
export type DocumentCreateNestedManyWithoutTypeInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutTypeInput, Prisma.DocumentUncheckedCreateWithoutTypeInput> | Prisma.DocumentCreateWithoutTypeInput[] | Prisma.DocumentUncheckedCreateWithoutTypeInput[];
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutTypeInput | Prisma.DocumentCreateOrConnectWithoutTypeInput[];
    createMany?: Prisma.DocumentCreateManyTypeInputEnvelope;
    connect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
};
export type DocumentUncheckedCreateNestedManyWithoutTypeInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutTypeInput, Prisma.DocumentUncheckedCreateWithoutTypeInput> | Prisma.DocumentCreateWithoutTypeInput[] | Prisma.DocumentUncheckedCreateWithoutTypeInput[];
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutTypeInput | Prisma.DocumentCreateOrConnectWithoutTypeInput[];
    createMany?: Prisma.DocumentCreateManyTypeInputEnvelope;
    connect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
};
export type DocumentUpdateManyWithoutTypeNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutTypeInput, Prisma.DocumentUncheckedCreateWithoutTypeInput> | Prisma.DocumentCreateWithoutTypeInput[] | Prisma.DocumentUncheckedCreateWithoutTypeInput[];
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutTypeInput | Prisma.DocumentCreateOrConnectWithoutTypeInput[];
    upsert?: Prisma.DocumentUpsertWithWhereUniqueWithoutTypeInput | Prisma.DocumentUpsertWithWhereUniqueWithoutTypeInput[];
    createMany?: Prisma.DocumentCreateManyTypeInputEnvelope;
    set?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    disconnect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    delete?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    connect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    update?: Prisma.DocumentUpdateWithWhereUniqueWithoutTypeInput | Prisma.DocumentUpdateWithWhereUniqueWithoutTypeInput[];
    updateMany?: Prisma.DocumentUpdateManyWithWhereWithoutTypeInput | Prisma.DocumentUpdateManyWithWhereWithoutTypeInput[];
    deleteMany?: Prisma.DocumentScalarWhereInput | Prisma.DocumentScalarWhereInput[];
};
export type DocumentUncheckedUpdateManyWithoutTypeNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutTypeInput, Prisma.DocumentUncheckedCreateWithoutTypeInput> | Prisma.DocumentCreateWithoutTypeInput[] | Prisma.DocumentUncheckedCreateWithoutTypeInput[];
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutTypeInput | Prisma.DocumentCreateOrConnectWithoutTypeInput[];
    upsert?: Prisma.DocumentUpsertWithWhereUniqueWithoutTypeInput | Prisma.DocumentUpsertWithWhereUniqueWithoutTypeInput[];
    createMany?: Prisma.DocumentCreateManyTypeInputEnvelope;
    set?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    disconnect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    delete?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    connect?: Prisma.DocumentWhereUniqueInput | Prisma.DocumentWhereUniqueInput[];
    update?: Prisma.DocumentUpdateWithWhereUniqueWithoutTypeInput | Prisma.DocumentUpdateWithWhereUniqueWithoutTypeInput[];
    updateMany?: Prisma.DocumentUpdateManyWithWhereWithoutTypeInput | Prisma.DocumentUpdateManyWithWhereWithoutTypeInput[];
    deleteMany?: Prisma.DocumentScalarWhereInput | Prisma.DocumentScalarWhereInput[];
};
export type DocumentCreateNestedOneWithoutVersionsInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutVersionsInput, Prisma.DocumentUncheckedCreateWithoutVersionsInput>;
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutVersionsInput;
    connect?: Prisma.DocumentWhereUniqueInput;
};
export type DocumentUpdateOneRequiredWithoutVersionsNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentCreateWithoutVersionsInput, Prisma.DocumentUncheckedCreateWithoutVersionsInput>;
    connectOrCreate?: Prisma.DocumentCreateOrConnectWithoutVersionsInput;
    upsert?: Prisma.DocumentUpsertWithoutVersionsInput;
    connect?: Prisma.DocumentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DocumentUpdateToOneWithWhereWithoutVersionsInput, Prisma.DocumentUpdateWithoutVersionsInput>, Prisma.DocumentUncheckedUpdateWithoutVersionsInput>;
};
export type DocumentCreateWithoutOrderInput = {
    createdAt?: Date | string;
    type: Prisma.DocumentTypeCreateNestedOneWithoutDocumentsInput;
    versions?: Prisma.DocumentVersionCreateNestedManyWithoutDocumentInput;
};
export type DocumentUncheckedCreateWithoutOrderInput = {
    id?: number;
    typeCode: $Enums.DocumentTypeCode;
    createdAt?: Date | string;
    versions?: Prisma.DocumentVersionUncheckedCreateNestedManyWithoutDocumentInput;
};
export type DocumentCreateOrConnectWithoutOrderInput = {
    where: Prisma.DocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentCreateWithoutOrderInput, Prisma.DocumentUncheckedCreateWithoutOrderInput>;
};
export type DocumentCreateManyOrderInputEnvelope = {
    data: Prisma.DocumentCreateManyOrderInput | Prisma.DocumentCreateManyOrderInput[];
    skipDuplicates?: boolean;
};
export type DocumentUpsertWithWhereUniqueWithoutOrderInput = {
    where: Prisma.DocumentWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocumentUpdateWithoutOrderInput, Prisma.DocumentUncheckedUpdateWithoutOrderInput>;
    create: Prisma.XOR<Prisma.DocumentCreateWithoutOrderInput, Prisma.DocumentUncheckedCreateWithoutOrderInput>;
};
export type DocumentUpdateWithWhereUniqueWithoutOrderInput = {
    where: Prisma.DocumentWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocumentUpdateWithoutOrderInput, Prisma.DocumentUncheckedUpdateWithoutOrderInput>;
};
export type DocumentUpdateManyWithWhereWithoutOrderInput = {
    where: Prisma.DocumentScalarWhereInput;
    data: Prisma.XOR<Prisma.DocumentUpdateManyMutationInput, Prisma.DocumentUncheckedUpdateManyWithoutOrderInput>;
};
export type DocumentScalarWhereInput = {
    AND?: Prisma.DocumentScalarWhereInput | Prisma.DocumentScalarWhereInput[];
    OR?: Prisma.DocumentScalarWhereInput[];
    NOT?: Prisma.DocumentScalarWhereInput | Prisma.DocumentScalarWhereInput[];
    id?: Prisma.IntFilter<"Document"> | number;
    orderId?: Prisma.IntFilter<"Document"> | number;
    typeCode?: Prisma.EnumDocumentTypeCodeFilter<"Document"> | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeFilter<"Document"> | Date | string;
};
export type DocumentCreateWithoutTypeInput = {
    createdAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutDocumentsInput;
    versions?: Prisma.DocumentVersionCreateNestedManyWithoutDocumentInput;
};
export type DocumentUncheckedCreateWithoutTypeInput = {
    id?: number;
    orderId: number;
    createdAt?: Date | string;
    versions?: Prisma.DocumentVersionUncheckedCreateNestedManyWithoutDocumentInput;
};
export type DocumentCreateOrConnectWithoutTypeInput = {
    where: Prisma.DocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentCreateWithoutTypeInput, Prisma.DocumentUncheckedCreateWithoutTypeInput>;
};
export type DocumentCreateManyTypeInputEnvelope = {
    data: Prisma.DocumentCreateManyTypeInput | Prisma.DocumentCreateManyTypeInput[];
    skipDuplicates?: boolean;
};
export type DocumentUpsertWithWhereUniqueWithoutTypeInput = {
    where: Prisma.DocumentWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocumentUpdateWithoutTypeInput, Prisma.DocumentUncheckedUpdateWithoutTypeInput>;
    create: Prisma.XOR<Prisma.DocumentCreateWithoutTypeInput, Prisma.DocumentUncheckedCreateWithoutTypeInput>;
};
export type DocumentUpdateWithWhereUniqueWithoutTypeInput = {
    where: Prisma.DocumentWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocumentUpdateWithoutTypeInput, Prisma.DocumentUncheckedUpdateWithoutTypeInput>;
};
export type DocumentUpdateManyWithWhereWithoutTypeInput = {
    where: Prisma.DocumentScalarWhereInput;
    data: Prisma.XOR<Prisma.DocumentUpdateManyMutationInput, Prisma.DocumentUncheckedUpdateManyWithoutTypeInput>;
};
export type DocumentCreateWithoutVersionsInput = {
    createdAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutDocumentsInput;
    type: Prisma.DocumentTypeCreateNestedOneWithoutDocumentsInput;
};
export type DocumentUncheckedCreateWithoutVersionsInput = {
    id?: number;
    orderId: number;
    typeCode: $Enums.DocumentTypeCode;
    createdAt?: Date | string;
};
export type DocumentCreateOrConnectWithoutVersionsInput = {
    where: Prisma.DocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentCreateWithoutVersionsInput, Prisma.DocumentUncheckedCreateWithoutVersionsInput>;
};
export type DocumentUpsertWithoutVersionsInput = {
    update: Prisma.XOR<Prisma.DocumentUpdateWithoutVersionsInput, Prisma.DocumentUncheckedUpdateWithoutVersionsInput>;
    create: Prisma.XOR<Prisma.DocumentCreateWithoutVersionsInput, Prisma.DocumentUncheckedCreateWithoutVersionsInput>;
    where?: Prisma.DocumentWhereInput;
};
export type DocumentUpdateToOneWithWhereWithoutVersionsInput = {
    where?: Prisma.DocumentWhereInput;
    data: Prisma.XOR<Prisma.DocumentUpdateWithoutVersionsInput, Prisma.DocumentUncheckedUpdateWithoutVersionsInput>;
};
export type DocumentUpdateWithoutVersionsInput = {
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutDocumentsNestedInput;
    type?: Prisma.DocumentTypeUpdateOneRequiredWithoutDocumentsNestedInput;
};
export type DocumentUncheckedUpdateWithoutVersionsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderId?: Prisma.IntFieldUpdateOperationsInput | number;
    typeCode?: Prisma.EnumDocumentTypeCodeFieldUpdateOperationsInput | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentCreateManyOrderInput = {
    id?: number;
    typeCode: $Enums.DocumentTypeCode;
    createdAt?: Date | string;
};
export type DocumentUpdateWithoutOrderInput = {
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.DocumentTypeUpdateOneRequiredWithoutDocumentsNestedInput;
    versions?: Prisma.DocumentVersionUpdateManyWithoutDocumentNestedInput;
};
export type DocumentUncheckedUpdateWithoutOrderInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    typeCode?: Prisma.EnumDocumentTypeCodeFieldUpdateOperationsInput | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    versions?: Prisma.DocumentVersionUncheckedUpdateManyWithoutDocumentNestedInput;
};
export type DocumentUncheckedUpdateManyWithoutOrderInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    typeCode?: Prisma.EnumDocumentTypeCodeFieldUpdateOperationsInput | $Enums.DocumentTypeCode;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentCreateManyTypeInput = {
    id?: number;
    orderId: number;
    createdAt?: Date | string;
};
export type DocumentUpdateWithoutTypeInput = {
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutDocumentsNestedInput;
    versions?: Prisma.DocumentVersionUpdateManyWithoutDocumentNestedInput;
};
export type DocumentUncheckedUpdateWithoutTypeInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    versions?: Prisma.DocumentVersionUncheckedUpdateManyWithoutDocumentNestedInput;
};
export type DocumentUncheckedUpdateManyWithoutTypeInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentCountOutputType = {
    versions: number;
};
export type DocumentCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    versions?: boolean | DocumentCountOutputTypeCountVersionsArgs;
};
export type DocumentCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentCountOutputTypeSelect<ExtArgs> | null;
};
export type DocumentCountOutputTypeCountVersionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentVersionWhereInput;
};
export type DocumentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderId?: boolean;
    typeCode?: boolean;
    createdAt?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    type?: boolean | Prisma.DocumentTypeDefaultArgs<ExtArgs>;
    versions?: boolean | Prisma.Document$versionsArgs<ExtArgs>;
    _count?: boolean | Prisma.DocumentCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["document"]>;
export type DocumentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderId?: boolean;
    typeCode?: boolean;
    createdAt?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    type?: boolean | Prisma.DocumentTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["document"]>;
export type DocumentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderId?: boolean;
    typeCode?: boolean;
    createdAt?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    type?: boolean | Prisma.DocumentTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["document"]>;
export type DocumentSelectScalar = {
    id?: boolean;
    orderId?: boolean;
    typeCode?: boolean;
    createdAt?: boolean;
};
export type DocumentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "orderId" | "typeCode" | "createdAt", ExtArgs["result"]["document"]>;
export type DocumentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    type?: boolean | Prisma.DocumentTypeDefaultArgs<ExtArgs>;
    versions?: boolean | Prisma.Document$versionsArgs<ExtArgs>;
    _count?: boolean | Prisma.DocumentCountOutputTypeDefaultArgs<ExtArgs>;
};
export type DocumentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    type?: boolean | Prisma.DocumentTypeDefaultArgs<ExtArgs>;
};
export type DocumentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    type?: boolean | Prisma.DocumentTypeDefaultArgs<ExtArgs>;
};
export type $DocumentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Document";
    objects: {
        order: Prisma.$OrderPayload<ExtArgs>;
        type: Prisma.$DocumentTypePayload<ExtArgs>;
        versions: Prisma.$DocumentVersionPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        orderId: number;
        typeCode: $Enums.DocumentTypeCode;
        createdAt: Date;
    }, ExtArgs["result"]["document"]>;
    composites: {};
};
export type DocumentGetPayload<S extends boolean | null | undefined | DocumentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DocumentPayload, S>;
export type DocumentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DocumentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DocumentCountAggregateInputType | true;
};
export interface DocumentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Document'];
        meta: {
            name: 'Document';
        };
    };
    findUnique<T extends DocumentFindUniqueArgs>(args: Prisma.SelectSubset<T, DocumentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DocumentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DocumentFindFirstArgs>(args?: Prisma.SelectSubset<T, DocumentFindFirstArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DocumentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DocumentFindManyArgs>(args?: Prisma.SelectSubset<T, DocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DocumentCreateArgs>(args: Prisma.SelectSubset<T, DocumentCreateArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DocumentCreateManyArgs>(args?: Prisma.SelectSubset<T, DocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DocumentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DocumentDeleteArgs>(args: Prisma.SelectSubset<T, DocumentDeleteArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DocumentUpdateArgs>(args: Prisma.SelectSubset<T, DocumentUpdateArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DocumentDeleteManyArgs>(args?: Prisma.SelectSubset<T, DocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DocumentUpdateManyArgs>(args: Prisma.SelectSubset<T, DocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DocumentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DocumentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DocumentUpsertArgs>(args: Prisma.SelectSubset<T, DocumentUpsertArgs<ExtArgs>>): Prisma.Prisma__DocumentClient<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DocumentCountArgs>(args?: Prisma.Subset<T, DocumentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DocumentCountAggregateOutputType> : number>;
    aggregate<T extends DocumentAggregateArgs>(args: Prisma.Subset<T, DocumentAggregateArgs>): Prisma.PrismaPromise<GetDocumentAggregateType<T>>;
    groupBy<T extends DocumentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DocumentGroupByArgs['orderBy'];
    } : {
        orderBy?: DocumentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DocumentFieldRefs;
}
export interface Prisma__DocumentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    order<T extends Prisma.OrderDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OrderDefaultArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    type<T extends Prisma.DocumentTypeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DocumentTypeDefaultArgs<ExtArgs>>): Prisma.Prisma__DocumentTypeClient<runtime.Types.Result.GetResult<Prisma.$DocumentTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    versions<T extends Prisma.Document$versionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Document$versionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentVersionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DocumentFieldRefs {
    readonly id: Prisma.FieldRef<"Document", 'Int'>;
    readonly orderId: Prisma.FieldRef<"Document", 'Int'>;
    readonly typeCode: Prisma.FieldRef<"Document", 'DocumentTypeCode'>;
    readonly createdAt: Prisma.FieldRef<"Document", 'DateTime'>;
}
export type DocumentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    where: Prisma.DocumentWhereUniqueInput;
};
export type DocumentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    where: Prisma.DocumentWhereUniqueInput;
};
export type DocumentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    where?: Prisma.DocumentWhereInput;
    orderBy?: Prisma.DocumentOrderByWithRelationInput | Prisma.DocumentOrderByWithRelationInput[];
    cursor?: Prisma.DocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentScalarFieldEnum | Prisma.DocumentScalarFieldEnum[];
};
export type DocumentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    where?: Prisma.DocumentWhereInput;
    orderBy?: Prisma.DocumentOrderByWithRelationInput | Prisma.DocumentOrderByWithRelationInput[];
    cursor?: Prisma.DocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentScalarFieldEnum | Prisma.DocumentScalarFieldEnum[];
};
export type DocumentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    where?: Prisma.DocumentWhereInput;
    orderBy?: Prisma.DocumentOrderByWithRelationInput | Prisma.DocumentOrderByWithRelationInput[];
    cursor?: Prisma.DocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentScalarFieldEnum | Prisma.DocumentScalarFieldEnum[];
};
export type DocumentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentCreateInput, Prisma.DocumentUncheckedCreateInput>;
};
export type DocumentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DocumentCreateManyInput | Prisma.DocumentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DocumentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    data: Prisma.DocumentCreateManyInput | Prisma.DocumentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DocumentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DocumentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentUpdateInput, Prisma.DocumentUncheckedUpdateInput>;
    where: Prisma.DocumentWhereUniqueInput;
};
export type DocumentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DocumentUpdateManyMutationInput, Prisma.DocumentUncheckedUpdateManyInput>;
    where?: Prisma.DocumentWhereInput;
    limit?: number;
};
export type DocumentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentUpdateManyMutationInput, Prisma.DocumentUncheckedUpdateManyInput>;
    where?: Prisma.DocumentWhereInput;
    limit?: number;
    include?: Prisma.DocumentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DocumentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    where: Prisma.DocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentCreateInput, Prisma.DocumentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DocumentUpdateInput, Prisma.DocumentUncheckedUpdateInput>;
};
export type DocumentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
    where: Prisma.DocumentWhereUniqueInput;
};
export type DocumentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentWhereInput;
    limit?: number;
};
export type Document$versionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DocumentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentSelect<ExtArgs> | null;
    omit?: Prisma.DocumentOmit<ExtArgs> | null;
    include?: Prisma.DocumentInclude<ExtArgs> | null;
};
