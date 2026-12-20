import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type OrderModel = runtime.Types.Result.DefaultSelection<Prisma.$OrderPayload>;
export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null;
    _avg: OrderAvgAggregateOutputType | null;
    _sum: OrderSumAggregateOutputType | null;
    _min: OrderMinAggregateOutputType | null;
    _max: OrderMaxAggregateOutputType | null;
};
export type OrderAvgAggregateOutputType = {
    id: number | null;
    supplierId: number | null;
};
export type OrderSumAggregateOutputType = {
    id: number | null;
    supplierId: number | null;
};
export type OrderMinAggregateOutputType = {
    id: number | null;
    number: string | null;
    supplierId: number | null;
    countryCode: string | null;
    modal: $Enums.TransportMode | null;
    orderedAt: Date | null;
    createdAt: Date | null;
};
export type OrderMaxAggregateOutputType = {
    id: number | null;
    number: string | null;
    supplierId: number | null;
    countryCode: string | null;
    modal: $Enums.TransportMode | null;
    orderedAt: Date | null;
    createdAt: Date | null;
};
export type OrderCountAggregateOutputType = {
    id: number;
    number: number;
    supplierId: number;
    countryCode: number;
    modal: number;
    orderedAt: number;
    createdAt: number;
    _all: number;
};
export type OrderAvgAggregateInputType = {
    id?: true;
    supplierId?: true;
};
export type OrderSumAggregateInputType = {
    id?: true;
    supplierId?: true;
};
export type OrderMinAggregateInputType = {
    id?: true;
    number?: true;
    supplierId?: true;
    countryCode?: true;
    modal?: true;
    orderedAt?: true;
    createdAt?: true;
};
export type OrderMaxAggregateInputType = {
    id?: true;
    number?: true;
    supplierId?: true;
    countryCode?: true;
    modal?: true;
    orderedAt?: true;
    createdAt?: true;
};
export type OrderCountAggregateInputType = {
    id?: true;
    number?: true;
    supplierId?: true;
    countryCode?: true;
    modal?: true;
    orderedAt?: true;
    createdAt?: true;
    _all?: true;
};
export type OrderAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    cursor?: Prisma.OrderWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | OrderCountAggregateInputType;
    _avg?: OrderAvgAggregateInputType;
    _sum?: OrderSumAggregateInputType;
    _min?: OrderMinAggregateInputType;
    _max?: OrderMaxAggregateInputType;
};
export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
    [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateOrder[P]> : Prisma.GetScalarType<T[P], AggregateOrder[P]>;
};
export type OrderGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithAggregationInput | Prisma.OrderOrderByWithAggregationInput[];
    by: Prisma.OrderScalarFieldEnum[] | Prisma.OrderScalarFieldEnum;
    having?: Prisma.OrderScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: OrderCountAggregateInputType | true;
    _avg?: OrderAvgAggregateInputType;
    _sum?: OrderSumAggregateInputType;
    _min?: OrderMinAggregateInputType;
    _max?: OrderMaxAggregateInputType;
};
export type OrderGroupByOutputType = {
    id: number;
    number: string;
    supplierId: number;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date;
    createdAt: Date;
    _count: OrderCountAggregateOutputType | null;
    _avg: OrderAvgAggregateOutputType | null;
    _sum: OrderSumAggregateOutputType | null;
    _min: OrderMinAggregateOutputType | null;
    _max: OrderMaxAggregateOutputType | null;
};
export type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<OrderGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], OrderGroupByOutputType[P]> : Prisma.GetScalarType<T[P], OrderGroupByOutputType[P]>;
}>>;
export type OrderWhereInput = {
    AND?: Prisma.OrderWhereInput | Prisma.OrderWhereInput[];
    OR?: Prisma.OrderWhereInput[];
    NOT?: Prisma.OrderWhereInput | Prisma.OrderWhereInput[];
    id?: Prisma.IntFilter<"Order"> | number;
    number?: Prisma.StringFilter<"Order"> | string;
    supplierId?: Prisma.IntFilter<"Order"> | number;
    countryCode?: Prisma.StringFilter<"Order"> | string;
    modal?: Prisma.EnumTransportModeFilter<"Order"> | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    supplier?: Prisma.XOR<Prisma.SupplierScalarRelationFilter, Prisma.SupplierWhereInput>;
    documents?: Prisma.DocumentListRelationFilter;
};
export type OrderOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    supplierId?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrder;
    modal?: Prisma.SortOrder;
    orderedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    supplier?: Prisma.SupplierOrderByWithRelationInput;
    documents?: Prisma.DocumentOrderByRelationAggregateInput;
};
export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    number?: string;
    AND?: Prisma.OrderWhereInput | Prisma.OrderWhereInput[];
    OR?: Prisma.OrderWhereInput[];
    NOT?: Prisma.OrderWhereInput | Prisma.OrderWhereInput[];
    supplierId?: Prisma.IntFilter<"Order"> | number;
    countryCode?: Prisma.StringFilter<"Order"> | string;
    modal?: Prisma.EnumTransportModeFilter<"Order"> | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    supplier?: Prisma.XOR<Prisma.SupplierScalarRelationFilter, Prisma.SupplierWhereInput>;
    documents?: Prisma.DocumentListRelationFilter;
}, "id" | "number">;
export type OrderOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    supplierId?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrder;
    modal?: Prisma.SortOrder;
    orderedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.OrderCountOrderByAggregateInput;
    _avg?: Prisma.OrderAvgOrderByAggregateInput;
    _max?: Prisma.OrderMaxOrderByAggregateInput;
    _min?: Prisma.OrderMinOrderByAggregateInput;
    _sum?: Prisma.OrderSumOrderByAggregateInput;
};
export type OrderScalarWhereWithAggregatesInput = {
    AND?: Prisma.OrderScalarWhereWithAggregatesInput | Prisma.OrderScalarWhereWithAggregatesInput[];
    OR?: Prisma.OrderScalarWhereWithAggregatesInput[];
    NOT?: Prisma.OrderScalarWhereWithAggregatesInput | Prisma.OrderScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Order"> | number;
    number?: Prisma.StringWithAggregatesFilter<"Order"> | string;
    supplierId?: Prisma.IntWithAggregatesFilter<"Order"> | number;
    countryCode?: Prisma.StringWithAggregatesFilter<"Order"> | string;
    modal?: Prisma.EnumTransportModeWithAggregatesFilter<"Order"> | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeWithAggregatesFilter<"Order"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Order"> | Date | string;
};
export type OrderCreateInput = {
    number: string;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date | string;
    createdAt?: Date | string;
    supplier: Prisma.SupplierCreateNestedOneWithoutOrdersInput;
    documents?: Prisma.DocumentCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateInput = {
    id?: number;
    number: string;
    supplierId: number;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date | string;
    createdAt?: Date | string;
    documents?: Prisma.DocumentUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderUpdateInput = {
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    supplier?: Prisma.SupplierUpdateOneRequiredWithoutOrdersNestedInput;
    documents?: Prisma.DocumentUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    supplierId?: Prisma.IntFieldUpdateOperationsInput | number;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    documents?: Prisma.DocumentUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderCreateManyInput = {
    id?: number;
    number: string;
    supplierId: number;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date | string;
    createdAt?: Date | string;
};
export type OrderUpdateManyMutationInput = {
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    supplierId?: Prisma.IntFieldUpdateOperationsInput | number;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderListRelationFilter = {
    every?: Prisma.OrderWhereInput;
    some?: Prisma.OrderWhereInput;
    none?: Prisma.OrderWhereInput;
};
export type OrderOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type OrderCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    supplierId?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrder;
    modal?: Prisma.SortOrder;
    orderedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OrderAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    supplierId?: Prisma.SortOrder;
};
export type OrderMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    supplierId?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrder;
    modal?: Prisma.SortOrder;
    orderedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OrderMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    supplierId?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrder;
    modal?: Prisma.SortOrder;
    orderedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OrderSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    supplierId?: Prisma.SortOrder;
};
export type OrderScalarRelationFilter = {
    is?: Prisma.OrderWhereInput;
    isNot?: Prisma.OrderWhereInput;
};
export type OrderCreateNestedManyWithoutSupplierInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutSupplierInput, Prisma.OrderUncheckedCreateWithoutSupplierInput> | Prisma.OrderCreateWithoutSupplierInput[] | Prisma.OrderUncheckedCreateWithoutSupplierInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutSupplierInput | Prisma.OrderCreateOrConnectWithoutSupplierInput[];
    createMany?: Prisma.OrderCreateManySupplierInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUncheckedCreateNestedManyWithoutSupplierInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutSupplierInput, Prisma.OrderUncheckedCreateWithoutSupplierInput> | Prisma.OrderCreateWithoutSupplierInput[] | Prisma.OrderUncheckedCreateWithoutSupplierInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutSupplierInput | Prisma.OrderCreateOrConnectWithoutSupplierInput[];
    createMany?: Prisma.OrderCreateManySupplierInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUpdateManyWithoutSupplierNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutSupplierInput, Prisma.OrderUncheckedCreateWithoutSupplierInput> | Prisma.OrderCreateWithoutSupplierInput[] | Prisma.OrderUncheckedCreateWithoutSupplierInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutSupplierInput | Prisma.OrderCreateOrConnectWithoutSupplierInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutSupplierInput | Prisma.OrderUpsertWithWhereUniqueWithoutSupplierInput[];
    createMany?: Prisma.OrderCreateManySupplierInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutSupplierInput | Prisma.OrderUpdateWithWhereUniqueWithoutSupplierInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutSupplierInput | Prisma.OrderUpdateManyWithWhereWithoutSupplierInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderUncheckedUpdateManyWithoutSupplierNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutSupplierInput, Prisma.OrderUncheckedCreateWithoutSupplierInput> | Prisma.OrderCreateWithoutSupplierInput[] | Prisma.OrderUncheckedCreateWithoutSupplierInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutSupplierInput | Prisma.OrderCreateOrConnectWithoutSupplierInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutSupplierInput | Prisma.OrderUpsertWithWhereUniqueWithoutSupplierInput[];
    createMany?: Prisma.OrderCreateManySupplierInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutSupplierInput | Prisma.OrderUpdateWithWhereUniqueWithoutSupplierInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutSupplierInput | Prisma.OrderUpdateManyWithWhereWithoutSupplierInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type EnumTransportModeFieldUpdateOperationsInput = {
    set?: $Enums.TransportMode;
};
export type OrderCreateNestedOneWithoutDocumentsInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutDocumentsInput, Prisma.OrderUncheckedCreateWithoutDocumentsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutDocumentsInput;
    connect?: Prisma.OrderWhereUniqueInput;
};
export type OrderUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutDocumentsInput, Prisma.OrderUncheckedCreateWithoutDocumentsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutDocumentsInput;
    upsert?: Prisma.OrderUpsertWithoutDocumentsInput;
    connect?: Prisma.OrderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.OrderUpdateToOneWithWhereWithoutDocumentsInput, Prisma.OrderUpdateWithoutDocumentsInput>, Prisma.OrderUncheckedUpdateWithoutDocumentsInput>;
};
export type OrderCreateWithoutSupplierInput = {
    number: string;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date | string;
    createdAt?: Date | string;
    documents?: Prisma.DocumentCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutSupplierInput = {
    id?: number;
    number: string;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date | string;
    createdAt?: Date | string;
    documents?: Prisma.DocumentUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutSupplierInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutSupplierInput, Prisma.OrderUncheckedCreateWithoutSupplierInput>;
};
export type OrderCreateManySupplierInputEnvelope = {
    data: Prisma.OrderCreateManySupplierInput | Prisma.OrderCreateManySupplierInput[];
    skipDuplicates?: boolean;
};
export type OrderUpsertWithWhereUniqueWithoutSupplierInput = {
    where: Prisma.OrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.OrderUpdateWithoutSupplierInput, Prisma.OrderUncheckedUpdateWithoutSupplierInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutSupplierInput, Prisma.OrderUncheckedCreateWithoutSupplierInput>;
};
export type OrderUpdateWithWhereUniqueWithoutSupplierInput = {
    where: Prisma.OrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutSupplierInput, Prisma.OrderUncheckedUpdateWithoutSupplierInput>;
};
export type OrderUpdateManyWithWhereWithoutSupplierInput = {
    where: Prisma.OrderScalarWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateManyMutationInput, Prisma.OrderUncheckedUpdateManyWithoutSupplierInput>;
};
export type OrderScalarWhereInput = {
    AND?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
    OR?: Prisma.OrderScalarWhereInput[];
    NOT?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
    id?: Prisma.IntFilter<"Order"> | number;
    number?: Prisma.StringFilter<"Order"> | string;
    supplierId?: Prisma.IntFilter<"Order"> | number;
    countryCode?: Prisma.StringFilter<"Order"> | string;
    modal?: Prisma.EnumTransportModeFilter<"Order"> | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
};
export type OrderCreateWithoutDocumentsInput = {
    number: string;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date | string;
    createdAt?: Date | string;
    supplier: Prisma.SupplierCreateNestedOneWithoutOrdersInput;
};
export type OrderUncheckedCreateWithoutDocumentsInput = {
    id?: number;
    number: string;
    supplierId: number;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date | string;
    createdAt?: Date | string;
};
export type OrderCreateOrConnectWithoutDocumentsInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutDocumentsInput, Prisma.OrderUncheckedCreateWithoutDocumentsInput>;
};
export type OrderUpsertWithoutDocumentsInput = {
    update: Prisma.XOR<Prisma.OrderUpdateWithoutDocumentsInput, Prisma.OrderUncheckedUpdateWithoutDocumentsInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutDocumentsInput, Prisma.OrderUncheckedCreateWithoutDocumentsInput>;
    where?: Prisma.OrderWhereInput;
};
export type OrderUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: Prisma.OrderWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutDocumentsInput, Prisma.OrderUncheckedUpdateWithoutDocumentsInput>;
};
export type OrderUpdateWithoutDocumentsInput = {
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    supplier?: Prisma.SupplierUpdateOneRequiredWithoutOrdersNestedInput;
};
export type OrderUncheckedUpdateWithoutDocumentsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    supplierId?: Prisma.IntFieldUpdateOperationsInput | number;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderCreateManySupplierInput = {
    id?: number;
    number: string;
    countryCode: string;
    modal: $Enums.TransportMode;
    orderedAt: Date | string;
    createdAt?: Date | string;
};
export type OrderUpdateWithoutSupplierInput = {
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    documents?: Prisma.DocumentUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutSupplierInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    documents?: Prisma.DocumentUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateManyWithoutSupplierInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    number?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.StringFieldUpdateOperationsInput | string;
    modal?: Prisma.EnumTransportModeFieldUpdateOperationsInput | $Enums.TransportMode;
    orderedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderCountOutputType = {
    documents: number;
};
export type OrderCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    documents?: boolean | OrderCountOutputTypeCountDocumentsArgs;
};
export type OrderCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderCountOutputTypeSelect<ExtArgs> | null;
};
export type OrderCountOutputTypeCountDocumentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentWhereInput;
};
export type OrderSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    number?: boolean;
    supplierId?: boolean;
    countryCode?: boolean;
    modal?: boolean;
    orderedAt?: boolean;
    createdAt?: boolean;
    supplier?: boolean | Prisma.SupplierDefaultArgs<ExtArgs>;
    documents?: boolean | Prisma.Order$documentsArgs<ExtArgs>;
    _count?: boolean | Prisma.OrderCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["order"]>;
export type OrderSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    number?: boolean;
    supplierId?: boolean;
    countryCode?: boolean;
    modal?: boolean;
    orderedAt?: boolean;
    createdAt?: boolean;
    supplier?: boolean | Prisma.SupplierDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["order"]>;
export type OrderSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    number?: boolean;
    supplierId?: boolean;
    countryCode?: boolean;
    modal?: boolean;
    orderedAt?: boolean;
    createdAt?: boolean;
    supplier?: boolean | Prisma.SupplierDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["order"]>;
export type OrderSelectScalar = {
    id?: boolean;
    number?: boolean;
    supplierId?: boolean;
    countryCode?: boolean;
    modal?: boolean;
    orderedAt?: boolean;
    createdAt?: boolean;
};
export type OrderOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "number" | "supplierId" | "countryCode" | "modal" | "orderedAt" | "createdAt", ExtArgs["result"]["order"]>;
export type OrderInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    supplier?: boolean | Prisma.SupplierDefaultArgs<ExtArgs>;
    documents?: boolean | Prisma.Order$documentsArgs<ExtArgs>;
    _count?: boolean | Prisma.OrderCountOutputTypeDefaultArgs<ExtArgs>;
};
export type OrderIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    supplier?: boolean | Prisma.SupplierDefaultArgs<ExtArgs>;
};
export type OrderIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    supplier?: boolean | Prisma.SupplierDefaultArgs<ExtArgs>;
};
export type $OrderPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Order";
    objects: {
        supplier: Prisma.$SupplierPayload<ExtArgs>;
        documents: Prisma.$DocumentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        number: string;
        supplierId: number;
        countryCode: string;
        modal: $Enums.TransportMode;
        orderedAt: Date;
        createdAt: Date;
    }, ExtArgs["result"]["order"]>;
    composites: {};
};
export type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$OrderPayload, S>;
export type OrderCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: OrderCountAggregateInputType | true;
};
export interface OrderDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Order'];
        meta: {
            name: 'Order';
        };
    };
    findUnique<T extends OrderFindUniqueArgs>(args: Prisma.SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends OrderFindFirstArgs>(args?: Prisma.SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends OrderFindManyArgs>(args?: Prisma.SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends OrderCreateArgs>(args: Prisma.SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends OrderCreateManyArgs>(args?: Prisma.SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends OrderCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, OrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends OrderDeleteArgs>(args: Prisma.SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends OrderUpdateArgs>(args: Prisma.SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends OrderDeleteManyArgs>(args?: Prisma.SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends OrderUpdateManyArgs>(args: Prisma.SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends OrderUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, OrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends OrderUpsertArgs>(args: Prisma.SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends OrderCountArgs>(args?: Prisma.Subset<T, OrderCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], OrderCountAggregateOutputType> : number>;
    aggregate<T extends OrderAggregateArgs>(args: Prisma.Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>;
    groupBy<T extends OrderGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: OrderGroupByArgs['orderBy'];
    } : {
        orderBy?: OrderGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: OrderFieldRefs;
}
export interface Prisma__OrderClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    supplier<T extends Prisma.SupplierDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SupplierDefaultArgs<ExtArgs>>): Prisma.Prisma__SupplierClient<runtime.Types.Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    documents<T extends Prisma.Order$documentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Order$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface OrderFieldRefs {
    readonly id: Prisma.FieldRef<"Order", 'Int'>;
    readonly number: Prisma.FieldRef<"Order", 'String'>;
    readonly supplierId: Prisma.FieldRef<"Order", 'Int'>;
    readonly countryCode: Prisma.FieldRef<"Order", 'String'>;
    readonly modal: Prisma.FieldRef<"Order", 'TransportMode'>;
    readonly orderedAt: Prisma.FieldRef<"Order", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"Order", 'DateTime'>;
}
export type OrderFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where: Prisma.OrderWhereUniqueInput;
};
export type OrderFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where: Prisma.OrderWhereUniqueInput;
};
export type OrderFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    cursor?: Prisma.OrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
export type OrderFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    cursor?: Prisma.OrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
export type OrderFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    cursor?: Prisma.OrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
export type OrderCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OrderCreateInput, Prisma.OrderUncheckedCreateInput>;
};
export type OrderCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.OrderCreateManyInput | Prisma.OrderCreateManyInput[];
    skipDuplicates?: boolean;
};
export type OrderCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    data: Prisma.OrderCreateManyInput | Prisma.OrderCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.OrderIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type OrderUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OrderUpdateInput, Prisma.OrderUncheckedUpdateInput>;
    where: Prisma.OrderWhereUniqueInput;
};
export type OrderUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.OrderUpdateManyMutationInput, Prisma.OrderUncheckedUpdateManyInput>;
    where?: Prisma.OrderWhereInput;
    limit?: number;
};
export type OrderUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OrderUpdateManyMutationInput, Prisma.OrderUncheckedUpdateManyInput>;
    where?: Prisma.OrderWhereInput;
    limit?: number;
    include?: Prisma.OrderIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type OrderUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateInput, Prisma.OrderUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.OrderUpdateInput, Prisma.OrderUncheckedUpdateInput>;
};
export type OrderDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where: Prisma.OrderWhereUniqueInput;
};
export type OrderDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
    limit?: number;
};
export type Order$documentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type OrderDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
};
