import 'sequelize';

declare module 'sequelize' {
  namespace DataTypes {
    interface VectorDataTypeConstructor extends AbstractDataTypeConstructor {
      new (dimensions?: number): AbstractDataType;
      (dimensions?: number): AbstractDataType;
    }

    const VECTOR: VectorDataTypeConstructor;
    const HALFVEC: VectorDataTypeConstructor;
    const SPARSEVEC: VectorDataTypeConstructor;
  }

  namespace Sequelize {
    const VECTOR: typeof DataTypes.VECTOR;
    const HALFVEC: typeof DataTypes.HALFVEC;
    const SPARSEVEC: typeof DataTypes.SPARSEVEC;
  }
}
